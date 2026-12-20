import AppKit
import IOKit.graphics

struct PanelPixels: Equatable {
    let width: Int
    let height: Int

    var label: String {
        switch (max(width, height), min(width, height)) {
        case (3840, 2160): "原生 4K"
        case (2560, 1440): "原生 2K"
        case (1920, 1080): "原生 1080p"
        case (5120, 2880): "原生 5K"
        case (6016, 3384): "原生 6K"
        default: "原生 \(width)×\(height)"
        }
    }

    // HiDPI and refresh-rate variants can describe the same panel. Never use
    // the largest scaled framebuffer as a substitute for a native timing.
    static func detect(_ id: CGDirectDisplayID) -> PanelPixels? {
        let options = [kCGDisplayShowDuplicateLowResolutionModes: true] as CFDictionary
        guard let modes = CGDisplayCopyAllDisplayModes(id, options) as? [CGDisplayMode] else { return nil }
        var pixels: PanelPixels?
        for m in modes where m.ioFlags & UInt32(kDisplayModeNativeFlag) != 0 {
            guard m.pixelWidth > 0, m.pixelHeight > 0 else { continue }
            let candidate = PanelPixels(width: m.pixelWidth, height: m.pixelHeight)
            if let pixels, pixels != candidate { return nil }
            pixels = candidate
        }
        return pixels
    }
}

enum CoverPolicy: String {
    case center, full, off

    func region(in frame: CGRect) -> CGRect {
        self == .center ? frame.insetBy(dx: frame.width * 0.25, dy: frame.height * 0.20) : frame
    }
}

/// Geometry uses AppKit points throughout. No display pixels or window titles are read.
enum Desktop {
    static func flipped(_ r: CGRect, primaryHeight: CGFloat) -> CGRect {
        CGRect(x: r.minX, y: primaryHeight - r.maxY, width: r.width, height: r.height)
    }

    static func localPoint(_ p: CGPoint, frame: CGRect) -> CGPoint? {
        guard frame.contains(p), frame.width > 0, frame.height > 0 else { return nil }
        return CGPoint(x: (p.x - frame.minX) / frame.width, y: (frame.maxY - p.y) / frame.height)
    }

    /// Exact union via vertical strips. Handles tiled windows, seams and overlapping rects.
    static func coverage(_ frame: CGRect, _ windows: [CGRect]) -> Double {
        guard frame.width > 0, frame.height > 0 else { return 1 }
        let rects = windows.map { frame.intersection($0) }.filter { !$0.isEmpty }
        if rects.isEmpty { return 0 }
        if rects.contains(frame) { return 1 }
        let boundaries = Set(rects.flatMap { [$0.minX, $0.maxX] }).sorted()
        var area = 0.0
        let sorted = rects.sorted { $0.minY < $1.minY }
        for (a, b) in zip(boundaries, boundaries.dropFirst()) {
            var edge = frame.minY
            for r in sorted where r.minX <= a && r.maxX >= b && r.maxY > edge {
                area += (b - a) * (r.maxY - max(edge, r.minY))
                edge = r.maxY
            }
        }
        // Fractional center edges can leave a rounding residual after summing strips.
        let fraction = area / (frame.width * frame.height)
        return fraction >= 1 - 1e-12 ? 1 : fraction
    }

    static func isClick(from: CGPoint, to: CGPoint, seconds: Double) -> Bool {
        (0...0.38).contains(seconds) && hypot(to.x - from.x, to.y - from.y) <= 5
    }

    struct Windows {
        var opaque: [CGRect] = []
        var desktopIDs: Set<Int> = []

        // The Dock may have a transparent window the size of a whole display.
        // Ask AppKit who accepts a hit here, independent of coverage geometry.
        @MainActor func accepts(_ point: CGPoint) -> Bool {
            desktopIDs.contains(NSWindow.windowNumber(at: point, belowWindowWithWindowNumber: 0))
        }
    }

    // WindowServer alpha describes the whole window, not its clear pixels.
    // Only reconsider a possible full cover. Inspect the front-to-back order
    // so a hit on a lower app also reveals a pass-through overlay above it.
    static func checkedBounds(_ frame: CGRect, _ windows: [(id: Int, box: CGRect)],
                              desktopIDs: Set<Int>, hit: (CGPoint) -> Int) -> [CGRect] {
        let boxes = windows.map(\.box)
        guard coverage(frame, boxes) >= 1 else { return boxes }
        var below = desktopIDs
        var transparent = Set<Int>()
        for (id, box) in windows.reversed() {
            defer { below.insert(id) }
            let r = frame.intersection(box)
            guard !r.isEmpty else { continue }
            var passes = 0
            // Require two interior hits, away from rounded corners. Unknown
            // windows and controls in front are not evidence of transparency.
            for (x, y): (CGFloat, CGFloat) in [(0.5, 0.5), (0.25, 0.25), (0.75, 0.75),
                                              (0.25, 0.75), (0.75, 0.25)] {
                let target = hit(CGPoint(x: r.minX + x * r.width, y: r.minY + y * r.height))
                if target == id { break }
                if below.contains(target) { passes += 1 }
                if passes == 2 {
                    transparent.insert(id)
                    break
                }
            }
        }
        return windows.compactMap { transparent.contains($0.id) ? nil : $0.box }
    }

    @MainActor static func windows(checking frame: CGRect? = nil) -> Windows {
        var result = Windows()
        guard let primary = NSScreen.screens.first,
            let info = CGWindowListCopyWindowInfo(
                [.optionOnScreenOnly],
                kCGNullWindowID) as? [[String: Any]]
        else { return result }
        let pid = ProcessInfo.processInfo.processIdentifier
        let iconLevel = Int(CGWindowLevelForKey(.desktopIconWindow))
        let dockLevel = Int(CGWindowLevelForKey(.dockWindow))
        var candidates: [(id: Int, box: CGRect)] = []
        for row in info {
            guard let layer = row[kCGWindowLayer as String] as? Int else { continue }
            if layer <= iconLevel, let id = row[kCGWindowNumber as String] as? Int {
                result.desktopIDs.insert(id)
                continue
            }
            guard layer >= 0 && layer < dockLevel,
                let op = row[kCGWindowAlpha as String] as? Double, op > 0.04,
                let props = row[kCGWindowBounds as String] as? NSDictionary,
                let r = CGRect(dictionaryRepresentation: props as CFDictionary),
                r.width > 2, r.height > 2, !r.isInfinite
            else { continue }
            let box = flipped(r, primaryHeight: primary.frame.height)
            let own = (row[kCGWindowOwnerPID as String] as? Int32) == pid
            // Exclude menu extras and system overlays from full-screen detection.
            if op >= 0.98 && !own, let id = row[kCGWindowNumber as String] as? Int {
                candidates.append((id, box))
            }
        }
        if let frame {
            result.opaque = checkedBounds(frame, candidates, desktopIDs: result.desktopIDs) {
                NSWindow.windowNumber(at: $0, belowWindowWithWindowNumber: 0)
            }
        } else {
            result.opaque = candidates.map(\.box)
        }
        return result
    }
}

extension NSScreen {
    var perchID: String {
        (deviceDescription[NSDeviceDescriptionKey("NSScreenNumber")] as? NSNumber)?.stringValue ?? ""
    }
}

/// Only aggregate preferences cross a page restart. No pointer or scene history is stored.
enum PerchExperience {
    static let key = "perchExperience1"
    // Left, centre, right, nectar yield, refill seconds, habituation to harmless motion.
    static let baseline = [0.35, 0.55, 0.35, 0.7, 95, 0]

    fileprivate static func number(_ raw: Any?) -> Double? {
        // JavaScript booleans also bridge to NSNumber and would otherwise pass as 0 or 1.
        guard let n = raw as? NSNumber, CFGetTypeID(n) == CFNumberGetTypeID(), n.doubleValue.isFinite
        else { return nil }
        return n.doubleValue
    }

    private static func validated(_ raw: Any?) -> [Double]? {
        guard let items = raw as? [Any], items.count == baseline.count else { return nil }
        var values = [Double]()
        for (index, item) in items.enumerated() {
            let range: ClosedRange<Double> = index == 4 ? 50...180 : 0...1
            guard let value = number(item), range.contains(value) else { return nil }
            values.append(value)
        }
        return values
    }

    static func save(_ raw: Any?, to store: UserDefaults, now: Date = Date()) {
        guard let values = validated(raw), now.timeIntervalSince1970 > 0, now <= .distantFuture else { return }
        store.set(["savedAt": now.timeIntervalSince1970, "values": values], forKey: key)
    }

    static func load(from store: UserDefaults, now: Date = Date()) -> [Double] {
        guard let record = store.dictionary(forKey: key),
            let stamp = number(record["savedAt"]), stamp > 0, stamp <= Date.distantFuture.timeIntervalSince1970,
            now.timeIntervalSince1970 > 0, now <= .distantFuture,
            let values = validated(record["values"])
        else { return baseline }

        // A clock correction cannot amplify an association. These half-lives are product tuning.
        let days = (now.timeIntervalSince1970 - stamp) / 86_400
        guard days > 0 else { return values }
        let siteWeight = exp2(-days / 14)
        let motionWeight = exp2(-days / 3)
        return values.indices.map { i in
            baseline[i] + (values[i] - baseline[i]) * (i == 5 ? motionWeight : siteWeight)
        }
    }
}

/// Three climate scalars, three pairs of age/stock, then two learned
/// yield/refill pairs. No action, positions or wall-clock catch-up.
enum PerchEcosystem {
    static let key = "perchEcosystem1"

    private static func values(_ raw: Any?) -> [Double]? {
        guard let items = raw as? [Any], items.count == 13 else { return nil }
        let numbers = items.compactMap(PerchExperience.number)
        guard numbers.count == 13, numbers.allSatisfy({ (0...1).contains($0) }) else { return nil }
        return numbers
    }

    static func save(_ raw: Any?, to store: UserDefaults) {
        if let patch = values(raw) { store.set(patch, forKey: key) }
    }

    static func load(from store: UserDefaults) -> [Double]? {
        values(store.array(forKey: key))
    }
}
