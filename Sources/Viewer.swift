import AppKit
import SwiftUI

enum Study: String, CaseIterable {
    case scene, drawing, head, skeleton, feathers, ik
    var title: String {
        switch self {
        case .scene: "实景"
        case .drawing: "工程线框"
        case .head: "头部线框"
        case .skeleton: "骨骼"
        case .feathers: "羽毛结构"
        case .ik: "IK 目标"
        }
    }
    var key: String {
        switch self {
        case .scene: "1"
        case .drawing: "W"
        case .head: "H"
        case .skeleton: "S"
        case .feathers: "V"
        case .ik: "I"
        }
    }
}

// Respond only to events dispatched to this window. No keyboard monitor or
// system-wide shortcut registration. The web view never receives toolbar input.
@MainActor final class ViewerWindow: NSWindow {
    static let barHeight: CGFloat = 76
    weak var canvas: NSView?
    var onCommand: ((String) -> Void)?
    var onOrbit: ((Double, Double, Double) -> Void)?
    private var anchor: CGPoint?
    private var dragging = false

    private static let keys = [
        "B": "turn", "C": "color", "P": "pause", "D": "demo", "F": "fly", "R": "puff",
        "G": "inspect", " ": "startle", "0": "home",
    ]
    static func shortcut(_ event: NSEvent) -> String? {
        guard event.type == .keyDown,
              event.modifierFlags.intersection([.command, .control, .option, .function]).isEmpty,
              let key = event.charactersIgnoringModifiers?.uppercased() else { return nil }
        if let view = Study.allCases.first(where: { $0.key == key }) { return view.rawValue }
        return keys[key]
    }

    override func resignKey() {
        anchor = nil
        dragging = false
        super.resignKey()
    }

    override func sendEvent(_ event: NSEvent) {
        if event.window === self, isKeyWindow, let command = Self.shortcut(event) {
            if !event.isARepeat { onCommand?(command) }
            return
        }
        // AppKit can deliver wheel events in screen coordinates with no window.
        // This conversion runs only inside the receiving viewer's own event dispatch.
        if let canvas, event.window === self || (event.type == .scrollWheel && event.window == nil) {
            let p = event.window == nil ? convertPoint(fromScreen: event.locationInWindow) : event.locationInWindow
            let inside = canvas.frame.contains(p)
            switch event.type {
            case .leftMouseDown:
                dragging = false
                anchor = inside && event.modifierFlags.intersection([.command,.control,.option,.shift]).isEmpty ? p : nil
            case .leftMouseUp:
                anchor = nil
                dragging = false
            case .leftMouseDragged:
                if let from = anchor, isKeyWindow {
                    let dx = p.x - from.x, dy = p.y - from.y
                    if (dx != 0 || dy != 0) && (dragging || hypot(dx, dy) > 5) {
                        dragging = true
                        anchor = p
                        onOrbit?(dx / max(1, canvas.frame.width), -dy / max(1, canvas.frame.height), 0)
                    }
                }
            case .scrollWheel where inside && isKeyWindow:
                let delta = event.scrollingDeltaY * (event.hasPreciseScrollingDeltas ? 0.0035 : 0.09)
                if delta != 0 { onOrbit?(0, 0, min(0.34, max(-0.34, delta))) }
                return
            default: break
            }
        }
        super.sendEvent(event)
    }
}

struct ViewerBar: View {
    @ObservedObject var model: Observatory
    private var guide: String {
        switch model.study {
        case .scene: "拖动旋转 · 滚轮缩放 · 0 复位"
        case .drawing: "方格纸上的躯体与栖枝网格 · W 返回"
        case .head: "颈部切面跟随头骨运动 · H 返回"
        case .skeleton: "青色为骨架，金色为飞羽与尾羽骨 · S 返回"
        case .feathers: "绿为体羽，橙为喉羽，金为冠羽，蓝为翼羽，紫为尾羽 · V 返回"
        case .ik: "青点是喙尖，金环是目标。空闲时预标花心 · I 返回"
        }
    }
    private var shortcuts: some View {
        Menu {
            Section("观察视图") {
                ForEach(Study.allCases, id: \.self) { view in
                    Button("\(view.key)    \(view.title)") { model.send(view.rawValue) }
                }
                Button("0    复位镜头") { model.send("home") }
                Button("B    正反面") { model.send("turn") }
                Button("C    下一种羽色") { model.send("color") }
            }
            Section("动作") {
                Button("D    自动演示") { model.send("demo") }
                Button("P    暂停或继续") { model.send("pause") }
                Group {
                    Button("F    起飞") { model.send("fly") }
                    Button("R    抖羽") { model.send("puff") }
                    Button("G    放一只飞虫") { model.send("inspect") }
                    Button("空格    惊吓") { model.send("startle") }
                }.disabled(model.stopped)
            }
        } label: {
            Label("快捷键", systemImage: "keyboard")
        }.menuStyle(.borderlessButton).fixedSize()
    }
    var body: some View {
        VStack(spacing: 9) {
            HStack(spacing: 12) {
                Picker("观察视图", selection: Binding(get: { model.study }, set: { model.select($0) })) {
                    ForEach(Study.allCases, id: \.self) { view in
                        Text(view.title).tag(view).help("\(view.title)  \(view.key)")
                    }
                }.pickerStyle(.segmented).labelsHidden().frame(maxWidth: 470)
                Spacer(minLength: 0)
                if model.study == .ik {
                    Button("吸蜜") { model.send("sip") }.disabled(model.stopped)
                }
                Button { model.send("pause") } label: {
                    Image(systemName: model.stopped ? "play.fill" : "pause.fill")
                }.help("暂停或继续  P")
                Button("复位") { model.send("home") }.help("复位镜头  0")
                shortcuts
            }
            HStack(spacing: 8) {
                Text(guide).lineLimit(1).minimumScaleFactor(0.8).layoutPriority(1)
                Spacer(minLength: 2)
                if model.demoSecond >= 0 { Text("演示 \(model.demoSecond) / 35 秒").monospacedDigit() }
                Text(model.status).lineLimit(1)
            }.font(.system(size: 12)).foregroundStyle(.secondary)
        }
        .padding(.horizontal, 16).frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(.bar)
    }
}
