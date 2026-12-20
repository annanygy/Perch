import AppKit
import SwiftUI
import WebKit

struct Graphics: Codable, Equatable {
    var base = "fine"
    var resolution = "native"
    var active = 30
    var idle = 15
    var samples = 4
    var depth = 2
    var full = true
    var supersample = 1.0

    static func preset(_ name: String) -> Graphics {
        switch name {
        case "economy": Graphics(base: name, resolution: "auto", active: 30, idle: 15, depth: 0, full: false)
        case "balanced": Graphics(base: name, resolution: "auto", active: 60, idle: 30)
        case "fine": Graphics(resolution: "auto", active: 60, idle: 60)
        default: Graphics()
        }
    }
    static let idleRates = [5, 10, 15, 24, 30, 60]
    var valid: Bool {
        ["economy", "balanced", "fine"].contains(base) &&
        ["auto", "720", "1080", "1440", "2160", "native"].contains(resolution) &&
        [20, 24, 30, 60].contains(active) && Self.idleRates.contains(idle) &&
        [0, 2, 4].contains(samples) && (0...3).contains(depth) && [1, 1.5, 2].contains(supersample)
    }
    var parameters: [String: Any] {
        ["base": base, "resolution": resolution, "active": active, "idle": idle,
         "samples": samples, "depth": depth, "full": full, "supersample": supersample]
    }
}

struct Preferences: Codable, Equatable {
    var light = "auto"
    var quality = "balanced"
    var framing = 0.5
    var follow = true
    var feed = true
    var subtle = false
    var display = ""
    var stopCovered = true
    // Older settings only specify on/off. Preserve opt-out across upgrades.
    var fullCoverOnly: Bool?
    var coverPolicy: CoverPolicy {
        get { !stopCovered ? .off : fullCoverOnly == true ? .full : .center }
        set {
            stopCovered = newValue != .off
            fullCoverOnly = newValue == .full ? true : nil
        }
    }
    // Missing keys are the original colours and front view in 1.0 settings.
    var palette: Int?
    var rear: Bool?
    var custom: Graphics?
    var graphics: Graphics {
        get { quality == "custom" ? (custom ?? Graphics()) : Graphics.preset(quality) }
        set { custom = newValue; quality = "custom" }
    }
}

struct RenderInfo: Equatable {
    var output: String
    var internalSize: String
    var samples: Int
    init?(_ d: [String: Any]) {
        guard let w = d["width"] as? Int, let h = d["height"] as? Int,
              let rw = d["renderWidth"] as? Int, let rh = d["renderHeight"] as? Int,
              let aa = d["samples"] as? Int else { return nil }
        output = "\(w) × \(h)"
        internalSize = "\(rw) × \(rh)"
        samples = aa
    }
}

@MainActor
final class Observatory: ObservableObject {
    @Published var config = Preferences() { didSet { if oldValue != config { change?(oldValue) } } }
    @Published var photo: NSImage?
    @Published var phase = "day"
    @Published var activity = "rest"
    @Published var rate = 0
    @Published var hint = ""
    @Published var failure = false
    @Published var loaded = false
    @Published var stopped = false
    @Published var preview = false
    @Published var study = Study.scene
    @Published var demoSecond = -1
    var palette: Int {
        get { config.palette ?? 0 }
        set { config.palette = newValue }
    }
    var rear: Bool {
        get { config.rear ?? false }
        set { config.rear = newValue }
    }
    func select(_ view: Study) {
        guard preview else { return }
        study = view
        send("study")
    }
    @Published var settings = false
    enum SettingsPage: String {
        case root = "壁纸设置", graphics = "画质与帧率", advanced = "进阶画质"
        case about = "关于栖羽", credits = "开源许可与致谢"
    }
    @Published var settingsPage: SettingsPage = .root
    func back() {
        switch settingsPage {
        case .root: settings = false
        case .graphics, .about: settingsPage = .root
        case .advanced: settingsPage = .graphics
        case .credits: settingsPage = .about
        }
    }
    @Published var renderInfo: RenderInfo?
    @Published var powerSaver = false
    @Published var reason = ""
    @Published var screens: [(id: String, name: String)] = []
    @Published var panelPixels: PanelPixels?
    @Published var meals = 0
    var change: ((Preferences) -> Void)?
    var command: ((String) -> Void)?
    func send(_ key: String) { command?(key) }
    func restoreRecommendedGraphics() { config.graphics = Graphics() }
    var status: String {
        if failure { return "场景加载失败" }
        if !loaded { return "正在唤醒林间…" }
        if !reason.isEmpty { return reason }
        if !hint.isEmpty { return hint }
        return [
            "sip": "在花间吸蜜", "hover": "在花前悬停", "flower": "花枝上停了一只蝶", "flight": "振翅起飞", "away": "飞去了林间",
            "settling": "准备休息", "waking": "刚刚醒来", "alert": "在留意周围", "retreat": "正退回树枝",
            "preen": "在梳理羽毛", "watch": "盯着猎物",
            "eat": "正在进食", "sleep": "在枝头小憩", "hop": "沿着树枝跳跃", "puff": "抖了抖羽毛",
            "clean": "在整理鸟喙", "stretch": "在舒展翅膀",
            "sing": "在枝头轻鸣", "follow": "正看着你", "rest": "在枝头张望",
        ][activity] ?? "在枝头张望"
    }
    var season: String {
        ["day": "林间日光", "dusk": "落日余晖", "dawn": "晨雾初散", "night": "月下流萤"][phase] ?? "林间"
    }
}

@MainActor
final class Host: NSObject, NSApplicationDelegate, NSPopoverDelegate, NSWindowDelegate {
    let model = Observatory()
    private let popover = NSPopover()
    private var statusItem: NSStatusItem!
    private var engine: Engine!
    private var inspection: ViewerWindow?
    private let store = UserDefaults.standard
    private var heartbeat: Timer?
    private var movement: Timer?
    private var buttons: Any?
    private var localButtons: Any?
    private var screenSleeping = false
    private var locked = false
    private var asleep = false
    private var pendingClick: DispatchWorkItem?
    private var brief: DispatchWorkItem?
    private var wakeRetry: DispatchWorkItem?
    private var thumb: DispatchWorkItem?
    private var lastPoint: CGPoint?
    private var overScene = false
    private var press: (pt: CGPoint, t: Double)?
    private var lastBeat = 0.0
    private var lastPhoto = 0.0
    private var failures = 0
    private var trust = 0.0
    private var covers = Desktop.Windows()
    private var coveredChecks = 0
    private var blocked = false
    private var presented = false
    private var isQuitting = false
    private var now: Double { ProcessInfo.processInfo.systemUptime }
    private var display: NSScreen? {
        NSScreen.screens.first { $0.perchID == model.config.display } ?? NSScreen.screens.first
    }
    private var inputFrame: CGRect {
        if let w = inspection, let page = w.canvas {
            return w.convertToScreen(page.convert(page.bounds, to: nil))
        }
        return engine.panel.frame
    }
    private var runnable: Bool { model.loaded && !model.failure && model.reason.isEmpty }
    private var parameters: [String: Any] {
        let p = model.config
        let custom = p.quality == "custom" && !model.powerSaver
        var graphics = p.graphics.parameters
        if inspection == nil, let pixels = model.panelPixels {
            graphics["panel"] = [pixels.width, pixels.height]
        }
        return [
            "quality": model.powerSaver ? "economy" : p.graphics.base, "light": p.light,
            "graphics": custom ? graphics as Any : NSNull(),
            "follow": p.follow, "feed": p.feed, "framing": p.framing,
            "palette": model.palette, "rear": model.rear, "viewer": inspection != nil,
            "study": model.study.rawValue,
            "subtle": p.subtle || NSWorkspace.shared.accessibilityDisplayShouldReduceMotion,
        ]
    }
    func applicationDidFinishLaunching(_ notification: Notification) {
        if let raw = store.data(forKey: "settings"),
            let cfg = try? JSONDecoder().decode(Preferences.self, from: raw),
            ["economy", "balanced", "fine", "custom"].contains(cfg.quality),
            ["auto", "dawn", "day", "dusk", "night"].contains(cfg.light),
            (0...1).contains(cfg.framing), FeatherColor.all.indices.contains(cfg.palette ?? 0)
        {
            var restored = cfg
            if restored.custom?.valid == false { restored.custom = nil }
            model.config = restored
        }
        trust = store.double(forKey: "familiarity")
        model.meals = store.integer(forKey: "meals")
        model.powerSaver = ProcessInfo.processInfo.isLowPowerModeEnabled
        model.command = { [weak self] key in self?.command(key) }
        model.change = { [weak self] old in self?.preferencesChanged(from: old) }
        installMenu()
        observeSystem()
        updateDisplay()
        let timer = Timer(timeInterval: 1.05, repeats: true) { [weak self] _ in
            Task { @MainActor in self?.beat() }
        }
        timer.tolerance = 0.12
        RunLoop.main.add(timer, forMode: .common)
        heartbeat = timer
    }
    private func installMenu() {
        statusItem = NSStatusBar.system.statusItem(withLength: NSStatusItem.squareLength)
        if let b = statusItem.button {
            b.image = mark(size: 20)
            b.toolTip = "栖羽 · 互动壁纸"
            b.setAccessibilityLabel("栖羽")
            b.target = self
            b.action = #selector(toggleMenu)
            b.sendAction(on: [.leftMouseUp, .rightMouseUp])
        }
        let controller = NSHostingController(rootView: ControlPanel(model: model))
        controller.sizingOptions = [.preferredContentSize]
        popover.contentViewController = controller
        popover.behavior = .transient
        popover.delegate = self
    }
    @objc private func toggleMenu() {
        if popover.isShown {
            popover.performClose(nil)
            return
        }
        guard let b = statusItem.button else { return }
        popover.show(relativeTo: b.bounds, of: b, preferredEdge: .minY)
        popover.contentViewController?.view.window?.makeKey()
        refreshPhoto()
    }
    func popoverDidClose(_ notification: Notification) { thumb?.cancel() }
    private func refreshPhoto(after seconds: Double = 0) {
        thumb?.cancel()
        guard popover.isShown else { return }
        let work = DispatchWorkItem { [weak self] in
            guard let self, self.popover.isShown else { return }
            self.lastPhoto = self.now
            self.engine?.thumbnail()
        }
        thumb = work
        DispatchQueue.main.asyncAfter(deadline: .now() + seconds, execute: work)
    }
    func applicationShouldHandleReopen(_ sender: NSApplication, hasVisibleWindows flag: Bool) -> Bool {
        if !popover.isShown { toggleMenu() }
        return true
    }
    private func message(_ value: String) {
        brief?.cancel()
        model.hint = value
        let task = DispatchWorkItem { [weak self] in self?.model.hint = "" }
        brief = task
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.65, execute: task)
    }
    private func command(_ key: String) {
        if let mode = Study(rawValue: key) {
            model.select(model.study == mode ? .scene : mode)
            return
        }
        switch key {
        case "quit": NSApp.terminate(nil)
        case "study":
            guard inspection != nil else { return }
            engine.set(parameters)
            refreshPhoto(after: 0.1)
        case "color": model.palette = (model.palette + 1) % FeatherColor.all.count
        case "turn": model.rear.toggle()
        case "home":
            guard inspection != nil else { return }
            engine.orbit(0, 0, 0)
        case "demo":
            if model.loaded { engine.action("demo") }
        case "pause":
            model.stopped.toggle()
            applyPause()
        case "preview":
            popover.performClose(nil)
            if let w = inspection { w.close() } else { showPreview() }
        case "reset":
            model.config = Preferences()
            message("已恢复默认设置")
        case "retry":
            failures = 0
            reload()
        case "credits":
            if let url = Bundle.main.url(forResource: "来源与许可", withExtension: "txt") {
                NSWorkspace.shared.open(url)
            }
        default:
            guard runnable else { return }
            engine.action(key)
            refreshPhoto(after: 0.75)
        }
    }
    private func preferencesChanged(from old: Preferences) {
        store.set(try? JSONEncoder().encode(model.config), forKey: "settings")
        guard let engine else { return }
        if old.coverPolicy != model.config.coverPolicy {
            coveredChecks = 0
            blocked = false
        }
        if old.display != model.config.display || display?.frame != engine.panel.frame {
            updateDisplay()
        } else {
            engine.set(parameters)
        }
        applyPause()
        refreshPhoto(after: 1.25)
    }
    private func updateDisplay() {
        model.screens = NSScreen.screens.map { ($0.perchID, $0.localizedName) }
        guard let screen = display else { return }
        model.panelPixels = UInt32(screen.perchID).flatMap(PanelPixels.detect)
        if engine == nil {
            engine = Engine(frame: screen.frame)
            engine.receive = { [weak self] kind, data in self?.receive(kind, data) }
            reload()
        } else {
            engine.panel.setFrame(screen.frame, display: true)
            engine.set(parameters)
        }
        coveredChecks = 0
        blocked = false
        lastPoint = nil
        beat()
    }
    private func reload() {
        guard !isQuitting, engine != nil else { return }
        wakeRetry?.cancel()
        inspection?.close()
        model.demoSecond = -1
        model.failure = false
        model.loaded = false
        setMonitoring(false)
        var settings = parameters
        settings["familiar"] = trust
        settings["experience"] = PerchExperience.load(from: store)
        if let patch = PerchEcosystem.load(from: store) { settings["ecosystem"] = patch }
        engine.load(settings)
        lastBeat = now
    }
    private func fail(_ text: String) {
        guard !isQuitting, !model.failure else { return }
        NSLog("栖羽 %@", String(text.prefix(440)))
        model.failure = true
        model.loaded = false
        inspection?.close()
        setMonitoring(false)
        engine.stop()
        failures += 1
        if failures <= 2 {
            let work = DispatchWorkItem { [weak self] in self?.reload() }
            wakeRetry = work
            DispatchQueue.main.asyncAfter(deadline: .now() + Double(2 * failures), execute: work)
        } else {
            statusItem.button?.toolTip = "栖羽 · 加载失败，点按以重试"
        }
    }
    private func receive(_ kind: String, _ d: [String: Any]) {
        switch kind {
        case "ready":
            NSLog("栖羽离线场景就绪")
            model.loaded = true
            model.failure = false
            lastBeat = now
            engine.set(parameters)
            updateStatus(d)
            // The initial frame is always presented, even on a covered desktop.
            beat(force: true)
            refreshPhoto()
        case "error": fail(d["message"] as? String ?? "无法启动 WebGL")
        case "state":
            lastBeat = now
            if let t = d["t"] as? Double, t > 45 { failures = 0 }
            let priorActivity = model.activity
            let priorPhase = model.phase
            updateStatus(d)
            if runnable && popover.isShown && !model.settings
                && (priorActivity != model.activity || priorPhase != model.phase || now - lastPhoto > 2.2)
            {
                refreshPhoto()
            }
        case "thumbnail":
            if let raw = d["bytes"] as? String, let data = Data(base64Encoded: raw),
                let image = NSImage(data: data)
            {
                model.photo = image
            }
        case "ecosystem":
            PerchEcosystem.save(d["values"], to: store)
        case "experience":
            PerchExperience.save(d["values"], to: store)
        case "fed", "familiarity":
            trust = min(1, max(0, d["trust"] as? Double ?? trust))
            store.set(trust, forKey: "familiarity")
            guard kind == "fed" else { return }
            model.meals += 1
            store.set(model.meals, forKey: "meals")
            message("吃下了 · 第 \(model.meals) 次投喂")
            refreshPhoto()
        case "action":
            if d["resting"] as? Bool == true {
                message("它在休息，等它醒来再试试")
            } else if d["waiting"] as? Bool == true {
                message("等花朵开放、花蜜充足再试试")
            } else if (d["ok"] as? Bool) != true {
                message("它正忙，稍等一会儿")
            } else if d["queued"] as? Bool == true {
                message("等它在枝头停稳")
            } else if d["action"] as? String == "feed" {
                message("一只小飞虫飞近了")
            }
        default: break
        }
    }
    private func updateStatus(_ d: [String: Any]) {
        if let info = RenderInfo(d), model.renderInfo != info { model.renderInfo = info }
        if let value = d["demo"] as? Int, model.demoSecond != value { model.demoSecond = value }
        if let phase = d["phase"] as? String, phase != model.phase { model.phase = phase }
        if let activity = d["behaviour"] as? String, model.activity != activity { model.activity = activity }
        if let rate = d["actual"] as? Int, model.rate != rate { model.rate = rate }
        let text = "栖羽 · " + model.status
        if statusItem.button?.toolTip != text { statusItem.button?.toolTip = text }
    }
    private func showPreview() {
        guard model.loaded, let page = engine.page else { return }
        let bar = ViewerWindow.barHeight
        let size = NSSize(width: 960, height: 540 + bar)
        let w = ViewerWindow(
            contentRect: NSRect(origin: .zero, size: size), styleMask: [.titled, .closable, .resizable],
            backing: .buffered, defer: false)
        w.isReleasedWhenClosed = false
        w.title = "栖羽 · 观察窗"
        w.contentMinSize = NSSize(width: 700, height: 360 + bar)
        w.center()
        w.delegate = self
        setMonitoring(false)
        engine.panel.orderOut(nil)
        engine.panel.contentView = nil
        let tools = NSHostingView(rootView: ViewerBar(model: model))
        tools.frame = NSRect(x: 0, y: 0, width: size.width, height: bar)
        tools.autoresizingMask = [.width, .maxYMargin]
        page.frame = NSRect(x: 0, y: bar, width: size.width, height: size.height - bar)
        w.contentView?.addSubview(tools)
        w.contentView?.addSubview(page)
        w.canvas = page
        w.onCommand = { [weak self, weak w] key in
            guard let self, let w, self.inspection === w else { return }
            self.command(key)
        }
        w.onOrbit = { [weak self, weak w] dx, dy, zoom in
            guard let self, let w, self.inspection === w else { return }
            self.press = nil
            self.pendingClick?.cancel()
            self.engine.orbit(dx, dy, zoom)
        }
        inspection = w
        model.preview = true
        engine.set(parameters)
        NSApp.activate(ignoringOtherApps: true)
        w.makeKeyAndOrderFront(nil)
        lastPoint = nil
        beat()
    }
    func windowWillClose(_ note: Notification) {
        guard (note.object as? NSWindow) === inspection else { return }
        setMonitoring(false)
        inspection?.canvas?.removeFromSuperview()
        inspection = nil
        model.preview = false
        model.study = .scene
        guard !isQuitting, model.loaded, let page = engine.page else { return }
        page.frame = NSRect(origin: .zero, size: engine.panel.frame.size)
        engine.panel.contentView = page
        engine.set(parameters)
        engine.panel.orderFrontRegardless()
        lastPoint = nil
        beat()
    }
    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { false }

    private func observeSystem() {
        let center = NSWorkspace.shared.notificationCenter
        for name in [
            NSWorkspace.willSleepNotification, NSWorkspace.didWakeNotification,
            NSWorkspace.screensDidSleepNotification, NSWorkspace.screensDidWakeNotification,
            NSWorkspace.sessionDidResignActiveNotification, NSWorkspace.sessionDidBecomeActiveNotification,
            NSWorkspace.activeSpaceDidChangeNotification,
            NSWorkspace.accessibilityDisplayOptionsDidChangeNotification,
        ] {
            center.addObserver(self, selector: #selector(systemChanged(_:)), name: name, object: nil)
        }
        NotificationCenter.default.addObserver(
            self, selector: #selector(systemChanged(_:)),
            name: NSApplication.didChangeScreenParametersNotification, object: nil)
        NotificationCenter.default.addObserver(
            self, selector: #selector(occlusionChanged(_:)),
            name: NSWindow.didChangeOcclusionStateNotification, object: nil)
        for key in ["com.apple.screenIsLocked", "com.apple.screenIsUnlocked"] {
            DistributedNotificationCenter.default().addObserver(
                self, selector: #selector(systemChanged(_:)), name: Notification.Name(key), object: nil)
        }
    }
    private var isPresented: Bool {
        let window: NSWindow = inspection ?? engine.panel
        return window.isVisible && window.isOnActiveSpace && window.occlusionState.contains(.visible)
    }
    @objc private func occlusionChanged(_ note: Notification) {
        guard let engine, let window = note.object as? NSWindow,
            window === (inspection ?? engine.panel) else { return }
        // orderOut and reparenting can post synchronously. Wait until the scene
        // has reached its new window, and coalesce redundant notifications.
        DispatchQueue.main.async { [weak self] in
            guard let self, self.model.loaded, self.presented != self.isPresented else { return }
            self.beat()
        }
    }
    @objc private func systemChanged(_ note: Notification) {
        switch note.name {
        case NSWorkspace.screensDidSleepNotification: screenSleeping = true
        case NSWorkspace.screensDidWakeNotification: screenSleeping = false
        case NSWorkspace.willSleepNotification: asleep = true
        case NSWorkspace.didWakeNotification:
            asleep = false
            screenSleeping = false
        case NSWorkspace.sessionDidResignActiveNotification, Notification.Name("com.apple.screenIsLocked"):
            locked = true
        case NSWorkspace.sessionDidBecomeActiveNotification, Notification.Name("com.apple.screenIsUnlocked"):
            locked = false
        case NSApplication.didChangeScreenParametersNotification:
            lastBeat = now
            updateDisplay()
            return
        case NSWorkspace.accessibilityDisplayOptionsDidChangeNotification: engine?.set(parameters)
        default: break
        }
        lastBeat = now
        beat()
    }
    private func beat(force: Bool = false) {
        guard let engine, !isQuitting else { return }
        let low = ProcessInfo.processInfo.isLowPowerModeEnabled
        if low != model.powerSaver {
            model.powerSaver = low
            engine.set(parameters)
        }
        guard model.loaded else { return }
        // The heartbeat also recovers from a missed AppKit notification. Only
        // count visible time toward the WebKit watchdog, including on return.
        let visible = isPresented
        if !visible || !presented { lastBeat = now }
        if !visible && overScene { engine.input(CGPoint(x: -1, y: -1)) }
        presented = visible
        if !asleep && !screenSleeping && !locked && !model.stopped && inspection == nil {
            var hidden = !visible
            if visible, let screen = display {
                let region = model.config.coverPolicy.region(in: screen.visibleFrame)
                covers = Desktop.windows(checking: model.config.stopCovered ? region : nil)
                hidden = model.config.stopCovered && Desktop.coverage(region, covers.opaque) >= 1
            }
            coveredChecks = hidden ? min(coveredChecks + 1, 2) : 0
            blocked = coveredChecks >= 2
        }
        applyPause(force: force)
        if runnable && now - lastBeat > 24 {
            fail("渲染响应超时")
        }
    }
    private func applyPause(force: Bool = false) {
        var reason = ""
        if model.stopped {
            reason = "已暂停"
        } else if screenSleeping || locked || asleep {
            reason = "屏幕已休眠"
        } else if inspection != nil && !presented {
            reason = "观察窗被遮挡，已暂停"
        } else if model.config.stopCovered && blocked && inspection == nil {
            reason = "桌面被遮挡，已休眠"
        }
        let changed = model.reason != reason
        if changed { model.reason = reason }
        if (changed || force) && model.loaded {
            lastBeat = now
            engine.pause(!reason.isEmpty)
            statusItem.button?.toolTip = "栖羽 · " + model.status
        }
        setMonitoring(runnable && (model.config.follow || model.config.feed))
    }

    // A passive click monitor never consumes input. Ignore moves across another
    // app, the Dock and the menu bar, and suppress double-clicks and drags.
    private func setMonitoring(_ on: Bool) {
        if !on || !presented {
            movement?.invalidate()
            movement = nil
            if let m = buttons {
                NSEvent.removeMonitor(m)
                buttons = nil
            }
            if let m = localButtons {
                NSEvent.removeMonitor(m)
                localButtons = nil
            }
            // A valid click may have completed just before the window was
            // covered. Keep its double-click delay until we actually pause.
            if !on || !model.config.feed { pendingClick?.cancel() }
            press = nil
            overScene = false
            lastPoint = nil
            return
        }
        if movement == nil && model.config.follow {
            let clock = Timer(timeInterval: 1.0 / 30, repeats: true) { [weak self] _ in
                Task { @MainActor in self?.move() }
            }
            clock.tolerance = 0.004
            RunLoop.main.add(clock, forMode: .common)
            movement = clock
        } else if !model.config.follow {
            movement?.invalidate()
            movement = nil
            overScene = false
            lastPoint = nil
        }
        if !model.config.feed {
            if let m = buttons {
                NSEvent.removeMonitor(m)
                buttons = nil
            }
            if let m = localButtons {
                NSEvent.removeMonitor(m)
                localButtons = nil
            }
            pendingClick?.cancel()
            press = nil
            return
        }
        if buttons == nil && inspection == nil {
            buttons = NSEvent.addGlobalMonitorForEvents(matching: [.leftMouseDown, .leftMouseUp]) {
                [weak self] event in
                guard let self, self.inspection == nil else { return }
                self.click(event)
            }
        }
        if localButtons == nil && inspection != nil {
            localButtons = NSEvent.addLocalMonitorForEvents(matching: [.leftMouseDown, .leftMouseUp]) {
                [weak self] event in
                if let self, let w = self.inspection, event.window === w { self.click(event) }
                return event
            }
        }
    }
    private func usable(_ point: CGPoint, fresh: Bool) -> Bool {
        guard inputFrame.contains(point) else { return false }
        if let window = inspection {
            // An exposed part of an inactive viewer may still be under the mouse.
            return window.isVisible
                && NSWindow.windowNumber(at: point, belowWindowWithWindowNumber: 0) == window.windowNumber
        }
        guard let screen = display, screen.visibleFrame.contains(point), !popover.isShown else { return false }
        if fresh { covers = Desktop.windows() }
        return covers.accepts(point)
    }
    private func move() {
        guard presented, runnable, model.config.follow else { return }
        move(NSEvent.mouseLocation, buttonsDown: NSEvent.pressedMouseButtons != 0)
    }
    private func move(_ point: CGPoint, buttonsDown: Bool) {
        if buttonsDown {
            if let down = press, hypot(point.x - down.pt.x, point.y - down.pt.y) > 5 { press = nil }
            if overScene { engine.input(CGPoint(x: -1, y: -1)) }
            overScene = false
            lastPoint = point
            return
        }
        guard point != lastPoint else { return }
        lastPoint = point
        guard usable(point, fresh: false), let p = Desktop.localPoint(point, frame: inputFrame) else {
            if overScene { engine.input(CGPoint(x: -1, y: -1)) }
            overScene = false
            return
        }
        overScene = true
        engine.input(p)
    }
    private func click(_ event: NSEvent) {
        guard runnable, model.config.feed else { return }
        let pt: CGPoint
        if let w = inspection, event.window === w {
            pt = w.convertPoint(toScreen: event.locationInWindow)
        } else {
            pt = NSEvent.mouseLocation
        }
        if event.type == .leftMouseDown {
            pendingClick?.cancel()
            press = nil
            guard event.clickCount < 2,
                event.modifierFlags.intersection([.command, .control, .option, .shift]).isEmpty,
                usable(pt, fresh: true)
            else { return }
            press = (pt, event.timestamp)
        } else if let down = press {
            press = nil
            // Both ends must belong to this scene at the instant of the click.
            // A window moving over it during the double-click delay is unrelated.
            guard Desktop.isClick(from: down.pt, to: pt, seconds: event.timestamp - down.t),
                usable(pt, fresh: true), let p = Desktop.localPoint(pt, frame: inputFrame)
            else { return }
            let expected = inputFrame
            let work = DispatchWorkItem { [weak self] in
                guard let self, self.runnable, self.model.config.feed, self.inputFrame == expected
                else { return }
                self.engine.input(p, click: true)
            }
            pendingClick = work
            DispatchQueue.main.asyncAfter(deadline: .now() + NSEvent.doubleClickInterval, execute: work)
        }
    }
    func applicationWillTerminate(_ notification: Notification) {
        isQuitting = true
        heartbeat?.invalidate()
        setMonitoring(false)
        wakeRetry?.cancel()
        brief?.cancel()
        thumb?.cancel()
        NSWorkspace.shared.notificationCenter.removeObserver(self)
        DistributedNotificationCenter.default().removeObserver(self)
        NotificationCenter.default.removeObserver(self)
        engine?.stop()
        if let item = statusItem { NSStatusBar.system.removeStatusItem(item) }
    }
}
