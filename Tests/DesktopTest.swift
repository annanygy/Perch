import AppKit

@main
struct DesktopTest {
    static func main() {
        let primaryHeight = CGFloat(1080)
        let frame = CGRect(x: -1440, y: -170, width: 1440, height: 900)
        let mid = CGPoint(x: frame.midX, y: frame.midY)
        let core = CoverPolicy.center.region(in: frame)
        precondition(core == CGRect(x: -1080, y: 10, width: 720, height: 540))
        precondition(CoverPolicy.full.region(in: frame) == frame)
        precondition(Desktop.coverage(core, [core]) == 1 && Desktop.coverage(frame, [core]) == 0.3)
        precondition(Desktop.coverage(core, [core.offsetBy(dx: 1, dy: 0)]) < 1)
        let sides = core.divided(atDistance: 315, from: .minXEdge)
        precondition(Desktop.coverage(core, [sides.slice, sides.remainder]) == 1)
        let fractional = CoverPolicy.center.region(in: CGRect(x: 0, y: 0, width: 1920, height: 1058))
        for split in 1..<960 {
            let halves = fractional.integral.divided(atDistance: CGFloat(split), from: .minXEdge)
            precondition(Desktop.coverage(fractional, [halves.slice, halves.remainder]) == 1)
            precondition(Desktop.coverage(fractional, [halves.slice, halves.remainder.offsetBy(dx: 1, dy: 0)]) < 1)
        }
        precondition(PanelPixels(width: 3840, height: 2160).label == "原生 4K")
        precondition(PanelPixels(width: 1440, height: 2560).label == "原生 2K")
        precondition(PanelPixels(width: 1920, height: 1080).label == "原生 1080p")
        precondition(PanelPixels(width: 3440, height: 1440).label == "原生 3440×1440")
        print("PASS center rectangle, one-point gap, tiled center and native panel labels")
        precondition(Desktop.localPoint(mid, frame: frame) == CGPoint(x: 0.5, y: 0.5))
        precondition(Desktop.localPoint(.init(x: 500, y: 10), frame: frame) == nil)
        precondition(Desktop.localPoint(.init(x: -720, y: 505), frame: frame) == CGPoint(x: 0.5, y: 0.25))
        let above = CGRect(x: 0, y: -800, width: 1400, height: 800)
        precondition(Desktop.flipped(above, primaryHeight: primaryHeight).minY == primaryHeight)
        let flip = Desktop.flipped(frame, primaryHeight: primaryHeight)
        precondition(Desktop.flipped(flip, primaryHeight: primaryHeight) == frame)
        precondition(Desktop.isClick(from: mid, to: mid, seconds: 0.08))
        precondition(!Desktop.isClick(from: mid, to: mid, seconds: 0.81))
        precondition(!Desktop.isClick(from: mid, to: .zero, seconds: 0.12))
        let left = CGRect(x: -1440, y: -170, width: 750, height: 900)
        let right = CGRect(x: -720, y: -170, width: 810, height: 900)
        precondition(Desktop.coverage(frame, []) == 0)
        precondition(Desktop.coverage(frame, [left, right]) == 1)
        precondition(Desktop.coverage(frame, [right, right]) == 0.5)
        precondition(Desktop.coverage(frame, [above]) == 0)
        // Front-to-back snapshots with opaque-looking, click-through overlays.
        let desktop = 90
        let overlay = (id: 1, box: frame)
        let partial = (id: 2, box: CGRect(x: frame.minX, y: frame.minY, width: frame.width - 1, height: frame.height))
        let narrow = Desktop.checkedBounds(frame, [overlay, partial], desktopIDs: [desktop]) { _ in 2 }
        precondition(narrow == [partial.box], "even a one-point strip must remain visible")
        let tiles = Desktop.checkedBounds(frame, [overlay, (2, left), (3, right)], desktopIDs: [desktop]) {
            left.contains($0) ? 2 : 3
        }
        precondition(tiles == [left, right] && Desktop.coverage(frame, tiles) == 1)
        let stacked = Desktop.checkedBounds(frame, [overlay, (2, frame)], desktopIDs: [desktop]) { _ in desktop }
        precondition(stacked.isEmpty)
        let solid = Desktop.checkedBounds(frame, [overlay], desktopIDs: [desktop]) { _ in 1 }
        precondition(solid == [frame])
        let unknown = Desktop.checkedBounds(frame, [overlay], desktopIDs: [desktop]) { $0 == mid ? desktop : 0 }
        precondition(unknown == [frame], "one ambiguous sample cannot remove an opaque window")
        let open = Desktop.checkedBounds(frame, [partial], desktopIDs: [desktop]) { _ in
            preconditionFailure("partial coverage must not trigger extra queries")
        }
        precondition(open == [partial.box])
        print("PASS transparent overlays, lower windows, single-point gap, tiled and solid cover")
        // Compare the exact sweep with a brute-force oracle for irregular tiling.
        let screen = CGRect(x: -20, y: -15, width: 40, height: 30)
        var seed: UInt64 = 202612
        func draw(_ n: Int) -> Int {
            seed = seed &* 6_364_136_223_846_793_005 &+ 1
            return Int((seed >> 32) % UInt64(n))
        }
        for i in 0..<240 {
            var windows = [CGRect]()
            for _ in 0..<(i % 25) {
                let box = CGRect(x: draw(60) - 30, y: draw(50) - 25, width: draw(30), height: draw(25))
                windows.append(box)
            }
            var pixels = 0
            for y in -15..<15 {
                for x in -20..<20 {
                    let p = CGPoint(x: Double(x) + 0.5, y: Double(y) + 0.5)
                    if windows.contains(where: { $0.contains(p) }) { pixels += 1 }
                }
            }
            let result = Desktop.coverage(screen, windows)
            precondition(abs(result - Double(pixels) / 1200) < 0.000001)
        }
        print("PASS click, drag, negative screen origins, vertical layout and 240 overlapping-window cases")
        checkExperience()
    }

    static func checkExperience() {
        let suite = "local.ygy.perch.tests." + UUID().uuidString
        let store = UserDefaults(suiteName: suite)!
        defer { store.removePersistentDomain(forName: suite) }
        let start = Date(timeIntervalSince1970: 1_800_000_000)
        let fresh = [0.35, 0.55, 0.35, 0.7, 95, 0]
        let learned = [0.0, 0.8, 1, 0.6, 180, 0.5]
        func read(_ days: Double = 0) -> [Double] {
            PerchExperience.load(from: store, now: start.addingTimeInterval(days * 86_400))
        }
        store.set(19, forKey: "meals")
        store.set(0.4, forKey: "familiarity")
        store.set(Data([1, 2]), forKey: "settings")
        precondition(read() == fresh)
        let message = try! JSONSerialization.jsonObject(with: Data("[0,0.8,1,0.6,180,0.5]".utf8))
        PerchExperience.save(message, to: store, now: start)
        precondition(read() == learned && read(-1) == learned)
        let fortnight = read(14)
        for i in 0..<5 {
            precondition(abs(fortnight[i] - (fresh[i] + learned[i]) / 2) < 1e-10)
        }
        precondition(read(3)[5] == 0.25 && read(30_000) == fresh)
        precondition(read() == learned, "Repeated reads must not age the stored value twice")

        // A bad update must leave even the old timestamp intact.
        func reject(_ value: Any) {
            PerchExperience.save(value, to: store, now: start.addingTimeInterval(86_400))
            precondition(read(14) == fortnight)
        }
        reject(Array(learned.dropLast()))
        reject(learned + [0.2])
        for i in learned.indices {
            for bad: Any in [true, "0.2", NSNull(), Double.nan, Double.infinity,
                             i == 4 ? 49.99 : -0.01, i == 4 ? 180.01 : 1.01] as [Any] {
                var values = learned as [Any]
                values[i] = bad
                reject(values)
            }
        }
        PerchExperience.save([1, 0, 0, 1, 50, 0], to: store, now: start)
        precondition(read() == [1, 0, 0, 1, 50, 0])
        precondition(store.integer(forKey: "meals") == 19 && store.double(forKey: "familiarity") == 0.4)
        precondition(store.data(forKey: "settings") == Data([1, 2]))
        for malformed: Any in ["old", ["values": learned], ["savedAt": true, "values": learned],
                               ["savedAt": -1, "values": learned], ["savedAt": 1e30, "values": learned],
                               ["savedAt": start.timeIntervalSince1970, "values": [1, 0, 0, 1, 2, 0]]] as [Any] {
            store.set(malformed, forKey: PerchExperience.key)
            precondition(read() == fresh)
        }
        precondition(PerchEcosystem.load(from: store) == nil)
        let ecology = (0...12).map { Double($0) / 12 }
        PerchEcosystem.save(ecology, to: store)
        for bad: Any in [false, "1", -1, Double.nan, Double.infinity, 1.01] {
            var invalid: [Any] = ecology
            invalid[4] = bad
            PerchEcosystem.save(invalid, to: store)
            precondition(PerchEcosystem.load(from: store) == ecology)
        }
        store.set([0.1,0.2], forKey: PerchEcosystem.key)
        precondition(PerchEcosystem.load(from: store) == nil && store.integer(forKey: "meals") == 19)
        print("PASS ecosystem recovery rejects booleans, malformed and out-of-range values")
        print("PASS isolated experience, validation, decay, clock jumps and unchanged preferences")
    }
}
