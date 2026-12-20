import AppKit
import WebKit

final class ForestWindow: NSPanel {
    override var canBecomeKey: Bool { false }
    override var canBecomeMain: Bool { false }
    override func constrainFrameRect(_ frameRect: NSRect, to screen: NSScreen?) -> NSRect { frameRect }
}

@MainActor final class Engine: NSObject, WKScriptMessageHandler, WKNavigationDelegate {
    var receive: ((String, [String: Any]) -> Void)?
    let panel: ForestWindow
    private(set) var page: WKWebView!
    private(set) var ready = false
    private var pending = false
    private let base = Bundle.main.resourceURL!.appendingPathComponent("Forest", isDirectory: true)
    private var entry: URL { base.appendingPathComponent("index.html") }
    private var waitingForFirstFrame: Timer?

    init(frame: NSRect) {
        panel = ForestWindow(
            contentRect: frame, styleMask: [.borderless, .nonactivatingPanel],
            backing: .buffered, defer: false)
        super.init()
        panel.level = NSWindow.Level(rawValue: Int(CGWindowLevelForKey(.desktopWindow)) + 1)
        panel.collectionBehavior = [.canJoinAllSpaces, .stationary, .ignoresCycle]
        panel.isMovable = false
        panel.ignoresMouseEvents = true
        panel.hidesOnDeactivate = false
        panel.canHide = false
        panel.hasShadow = false
        panel.animationBehavior = .none
        panel.isRestorable = false
        panel.isReleasedWhenClosed = false
        panel.isOpaque = true
        panel.backgroundColor = NSColor(srgbRed: 0.065, green: 0.15, blue: 0.16, alpha: 1)
        panel.setFrame(frame, display: false)
    }
    static func json(_ data: [String: Any]) -> String {
        guard JSONSerialization.isValidJSONObject(data),
            let raw = try? JSONSerialization.data(withJSONObject: data),
            let text = String(data: raw, encoding: .utf8)
        else { return "{}" }
        return text
    }
    func load(_ settings: [String: Any]) {
        teardown()
        let conf = WKWebViewConfiguration()
        conf.websiteDataStore = .nonPersistent()
        conf.preferences.inactiveSchedulingPolicy = .none
        conf.preferences.javaScriptCanOpenWindowsAutomatically = false
        conf.userContentController.add(self, name: "perch")
        conf.userContentController.addUserScript(
            WKUserScript(
                source: "window.initial=\(Self.json(settings))",
                injectionTime: .atDocumentStart, forMainFrameOnly: true))
        page = WKWebView(frame: NSRect(origin: .zero, size: panel.frame.size), configuration: conf)
        page.autoresizingMask = [.width, .height]
        page.navigationDelegate = self
        page.underPageBackgroundColor = panel.backgroundColor
        page.allowsMagnification = false
        panel.contentView = page
        panel.alphaValue = 0.001
        panel.orderFrontRegardless()
        page.loadFileURL(entry, allowingReadAccessTo: base)
        waitingForFirstFrame = Timer.scheduledTimer(withTimeInterval: 45, repeats: false) { [weak self] _ in
            Task { @MainActor in
                guard let self, !self.ready else { return }
                self.receive?("error", ["message": "场景没有按时绘制首帧"])
            }
        }
    }
    func teardown() {
        waitingForFirstFrame?.invalidate()
        page?.configuration.userContentController.removeScriptMessageHandler(forName: "perch")
        page?.navigationDelegate = nil
        page?.stopLoading()
        panel.contentView = nil
        page = nil
        ready = false
        pending = false
    }
    func stop() {
        panel.orderOut(nil)
        teardown()
    }
    func webView(
        _ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
        decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
    ) {
        decisionHandler(action.request.url?.standardizedFileURL == entry.standardizedFileURL ? .allow : .cancel)
    }
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        receive?("error", ["message": "WebKit 进程已退出"])
    }
    func webView(
        _ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error
    ) {
        receive?("error", ["message": error.localizedDescription])
    }
    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        receive?("error", ["message": error.localizedDescription])
    }
    func userContentController(_ userContentController: WKUserContentController, didReceive msg: WKScriptMessage) {
        guard msg.webView === page, msg.frameInfo.isMainFrame, let d = msg.body as? [String: Any],
            let type = d["type"] as? String
        else { return }
        if type == "ready" {
            ready = true
            waitingForFirstFrame?.invalidate()
            NSAnimationContext.runAnimationGroup { tx in
                tx.duration = NSWorkspace.shared.accessibilityDisplayShouldReduceMotion ? 0 : 0.65
                panel.animator().alphaValue = 1
            }
        }
        receive?(type, d)
    }
    func set(_ d: [String: Any]) { run("set(\(Self.json(d)))") }
    func pause(_ paused: Bool) { run("pause(\(paused))") }
    func thumbnail() { run("thumbnail()") }
    func action(_ name: String) {
        guard ["feed", "sip", "fly", "preen", "puff", "hop", "sing", "inspect", "visit", "startle", "demo"].contains(name) else {
            return
        }
        run("action('\(name)')")
    }
    func orbit(_ x: Double, _ y: Double, _ zoom: Double) {
        guard x.isFinite, y.isFinite, zoom.isFinite else { return }
        run("orbit(\(x),\(y),\(zoom))")
    }
    func input(_ p: CGPoint, click: Bool = false) {
        guard ready, !pending || click else { return }
        if !click { pending = true }
        page.evaluateJavaScript("window.perch?.input(\(Double(p.x)),\(Double(p.y)),\(click))") {
            [weak self] _, _ in
            if !click { self?.pending = false }
        }
    }
    private func run(_ script: String) {
        guard ready else { return }
        page.evaluateJavaScript("window.perch?." + script, completionHandler: nil)
    }
}
