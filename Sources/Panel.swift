import SwiftUI

private let moss = Color(red: 0.07, green: 0.395, blue: 0.34)

struct FeatherColor {
    let name: String
    let throat: Color

    // Same order as Feather's PALETTES.
    static let all = [
        FeatherColor(name: "紫喉", throat: Color(red: 0.57, green: 0.18, blue: 0.76)),
        FeatherColor(name: "红宝石", throat: Color(red: 0.84, green: 0.12, blue: 0.19)),
        FeatherColor(name: "安娜", throat: Color(red: 0.94, green: 0.21, blue: 0.53)),
        FeatherColor(name: "蓝宝石", throat: Color(red: 0.11, green: 0.38, blue: 0.92)),
        FeatherColor(name: "火喉", throat: Color(red: 0.93, green: 0.39, blue: 0.04)),
    ]
}

private struct ActionStyle: ButtonStyle {
    var primary = false
    @Environment(\.isEnabled) private var enabled
    @Environment(\.colorScheme) private var scheme
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.system(size: 13, weight: .medium))
            .frame(maxWidth: .infinity, minHeight: 33)
            .foregroundStyle(primary ? Color.white : Color.primary)
            .background(
                primary ? moss : .primary.opacity(scheme == .dark ? 0.12 : 0.055),
                in: RoundedRectangle(cornerRadius: 8, style: .continuous)
            )
            .opacity(!enabled ? 0.48 : configuration.isPressed ? 0.72 : 1)
    }
}

struct ControlPanel: View {
    @ObservedObject var model: Observatory
    @Environment(\.colorScheme) private var scheme
    private let phases = [
        ("auto", "随时间", "clock"),
        ("dawn", "晨雾", "sunrise.fill"),
        ("day", "日光", "sun.max.fill"),
        ("dusk", "黄昏", "sunset.fill"),
        ("night", "月夜", "moon.stars.fill"),
    ]
    private var ink: Color {
        scheme == .dark ? Color(red: 0.52, green: 0.85, blue: 0.72) : moss
    }
    private func toolbar(_ symbol: String, _ label: String, _ f: @escaping () -> Void) -> some View {
        Button(action: f) {
            Image(systemName: symbol).font(.system(size: 15, weight: .medium))
                .frame(width: 26, height: 26).contentShape(Rectangle())
        }
        .buttonStyle(.plain).foregroundStyle(.secondary)
        .accessibilityLabel(label).help(label)
    }
    private var header: some View {
        HStack(spacing: 7) {
            if model.settings {
                toolbar("chevron.left", "返回") {
                    model.back()
                }
                Text(model.settingsPage.rawValue).font(.system(size: 15, weight: .semibold))
            } else {
                Image(nsImage: mark(size: 22)).foregroundStyle(ink)
                Text("栖羽").font(.system(size: 17, weight: .semibold, design: .serif)).tracking(1.4)
            }
            Spacer()
            if model.settings && model.settingsPage == .graphics {
                Button(action: model.restoreRecommendedGraphics) {
                    Label("恢复推荐设置", systemImage: "arrow.counterclockwise")
                }.buttonStyle(.plain).foregroundStyle(ink).disabled(model.powerSaver)
                    .help("仅恢复画质与帧率，原生分辨率、活动 30 帧、静栖 15 帧")
            } else if model.settings && model.settingsPage == .root {
                Button("恢复默认") { model.send("reset") }.buttonStyle(.plain).foregroundStyle(ink)
            } else if !model.settings {
                toolbar(model.stopped ? "play.fill" : "pause.fill", model.stopped ? "继续" : "暂停") {
                    model.send("pause")
                }
                toolbar("slider.horizontal.3", "壁纸设置") { model.settings = true }
            }
        }.frame(height: 28)
    }
    private var portrait: some View {
        ZStack(alignment: .bottomLeading) {
            Rectangle().fill(Color(red: 0.06, green: 0.19, blue: 0.17))
            if let photo = model.photo {
                Image(nsImage: photo).resizable().scaledToFill()
                    .frame(width: 328, height: 183).clipped()
            } else if !model.failure {
                ProgressView().controlSize(.small).colorScheme(.dark)
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
            }
            LinearGradient(
                colors: [.clear, .black.opacity(0.05), .black.opacity(0.7)],
                startPoint: .top, endPoint: .bottom)
            HStack(alignment: .bottom) {
                VStack(alignment: .leading, spacing: 4) {
                    if model.loaded {
                        Text(model.season).font(.system(size: 11, weight: .medium)).opacity(0.86)
                    }
                    Text(model.status).font(.system(size: 15, weight: .semibold))
                }
                Spacer()
                if model.failure {
                    Button("重试") { model.send("retry") }.buttonStyle(.bordered)
                } else if model.loaded {
                    Button {
                        model.send("preview")
                    } label: {
                        Label(
                            model.preview ? "回到桌面" : "观察窗",
                            systemImage: model.preview ? "desktopcomputer" : "arrow.up.left.and.arrow.down.right"
                        )
                        .font(.system(size: 12, weight: .medium)).padding(.horizontal, 9).frame(height: 27)
                        .background(.black.opacity(0.28), in: Capsule())
                        .overlay(Capsule().strokeBorder(.white.opacity(0.36), lineWidth: 0.75))
                    }.buttonStyle(.plain).help("在普通窗口与桌面之间切换")
                }
            }.foregroundStyle(.white).padding(13)
        }.frame(width: 328, height: 183).clipShape(RoundedRectangle(cornerRadius: 12, style: .continuous))
    }
    private var actions: some View {
        HStack(spacing: 7) {
            Button {
                model.send("feed")
            } label: {
                Label("投喂", systemImage: "ant.fill")
            }
            .buttonStyle(ActionStyle(primary: true))
            Button {
                model.send("puff")
            } label: {
                Label("抖羽", systemImage: "wind")
            }
            .buttonStyle(ActionStyle())
            Button {
                model.send("fly")
            } label: {
                Label("起飞", systemImage: "bird.fill")
            }
            .buttonStyle(ActionStyle())
            Menu {
                Button("飞到花前吸蜜") { model.send("sip") }
                Button("引来一只蝴蝶") { model.send("visit") }
                Button("梳理羽毛") { model.send("preen") }
                Button("换个落脚点") { model.send("hop") }
                Button("放一只飞虫") { model.send("inspect") }
                Button("做鸣叫动作") { model.send("sing") }
            } label: {
                Image(systemName: "ellipsis.circle").font(.system(size: 17))
                    .frame(width: 29, height: 33).contentShape(Rectangle())
            }.menuStyle(.borderlessButton).menuIndicator(.hidden).frame(width: 29)
                .help("更多动作").accessibilityLabel("更多动作")
        }
        .disabled(!model.loaded || !model.reason.isEmpty)
    }
    private var presentation: some View {
        HStack(spacing: 8) {
            Circle().fill(FeatherColor.all[model.palette].throat.gradient)
                .overlay(Circle().strokeBorder(.primary.opacity(0.12)))
                .frame(width: 12, height: 12).accessibilityHidden(true)
            Menu {
                Picker("羽毛配色", selection: $model.palette) {
                    ForEach(FeatherColor.all.indices, id: \.self) { i in
                        Text(FeatherColor.all[i].name).tag(i)
                    }
                }.pickerStyle(.inline)
            } label: {
                Text("羽色 · " + FeatherColor.all[model.palette].name)
            }
            .menuStyle(.borderlessButton).fixedSize()
            .help("羽毛配色").accessibilityLabel("羽毛配色").accessibilityValue(FeatherColor.all[model.palette].name)
            Divider().frame(height: 16)
            Button { model.send("turn") } label: {
                Label(model.rear ? "转到正面" : "转到背面", systemImage: "rotate.3d")
            }
            Spacer(minLength: 0)
            Button { model.send("demo") } label: {
                Label(model.demoSecond >= 0 ? "停止演示" : "自动演示",
                      systemImage: model.demoSecond >= 0 ? "stop.circle.fill" : "play.circle")
                    .foregroundStyle(model.demoSecond >= 0 ? ink : .primary)
            }
            .help("35 秒动作演示，随动画一起暂停")
            .disabled(!model.loaded)
        }
        .buttonStyle(.plain).font(.system(size: 12, weight: .medium))
        .padding(.horizontal, 8).frame(height: 33)
        .background(ink.opacity(0.065), in: RoundedRectangle(cornerRadius: 8, style: .continuous))
    }
    private var lighting: some View {
        HStack(spacing: 3) {
            ForEach(phases, id: \.0) { p in
                let selected = p.0 == model.config.light
                Button {
                    model.config.light = p.0
                } label: {
                    VStack(spacing: 5) {
                        Image(systemName: p.2).font(.system(size: 16)).frame(height: 20)
                            .foregroundStyle(selected ? ink : .secondary)
                        Text(p.1).font(.system(size: 12, weight: selected ? .semibold : .regular))
                    }.frame(maxWidth: .infinity, minHeight: 53)
                        .background(
                            selected ? ink.opacity(0.125) : Color.clear,
                            in: RoundedRectangle(cornerRadius: 8, style: .continuous)
                        )
                        .contentShape(Rectangle())
                }.buttonStyle(.plain)
                    .accessibilityAddTraits(selected ? .isSelected : [])
            }
        }
    }
    private var panel: some View {
        VStack(alignment: .leading, spacing: 13) {
            portrait
            actions
            presentation
            HStack {
                Text("林间光线").fontWeight(.medium)
                Spacer()
                if model.config.light == "auto" {
                    Text("随本地时间渐变").font(.caption).foregroundStyle(.secondary)
                } else {
                    Button("恢复自动") { model.config.light = "auto" }.buttonStyle(.plain).font(.caption)
                        .foregroundStyle(ink)
                }
            }.padding(.top, 3)
            lighting
            HStack(spacing: 10) {
                Text("远景")
                Slider(value: $model.config.framing, in: 0...1).controlSize(.small)
                    .accessibilityLabel("镜头远近")
                Text("近景")
            }.foregroundStyle(.secondary).font(.system(size: 12))
        }
    }
    // Shared settings rows keep values aligned, while the whole row opens the menu.
    private func group<Content: View>(@ViewBuilder _ content: () -> Content) -> some View {
        VStack(spacing: 0, content: content)
            .background(scheme == .dark ? Color.white.opacity(0.065) : .white,
                        in: RoundedRectangle(cornerRadius: 12, style: .continuous))
            .overlay(RoundedRectangle(cornerRadius: 12, style: .continuous)
                .strokeBorder(.primary.opacity(0.07), lineWidth: 0.5).allowsHitTesting(false))
    }

    private var separator: some View {
        Rectangle().fill(.primary.opacity(0.09)).frame(height: 0.5).padding(.leading, 42)
    }

    private func row(_ title: String, _ icon: String, _ value: String, detail: String? = nil,
                     navigates: Bool = false) -> some View {
        HStack(spacing: 10) {
            Image(systemName: icon).font(.system(size: 14, weight: .medium))
                .foregroundStyle(ink).frame(width: 19).accessibilityHidden(true)
            VStack(alignment: .leading, spacing: 3) {
                Text(title).font(.system(size: 13, weight: .medium)).foregroundStyle(.primary)
                if let detail {
                    Text(detail).font(.system(size: 11)).foregroundStyle(.secondary)
                }
            }.fixedSize(horizontal: true, vertical: false)
            Spacer(minLength: 3)
            Text(value).lineLimit(1).font(.system(size: 12.5, weight: .medium)).monospacedDigit()
                .foregroundStyle(navigates ? Color.secondary : ink)
            Image(systemName: navigates ? "chevron.right" : "chevron.up.chevron.down")
                .font(.system(size: 10, weight: .semibold)).foregroundStyle(.secondary)
                .frame(width: 10).accessibilityHidden(true)
        }.padding(.horizontal, 13).frame(maxWidth: .infinity, minHeight: detail == nil ? 41 : 54)
            .contentShape(Rectangle())
    }

    private func setting<T: Hashable>(_ title: String, _ icon: String, _ selection: Binding<T>,
                                      _ items: [(T, String)], detail: String? = nil) -> some View {
        let value = items.first { $0.0 == selection.wrappedValue }?.1 ?? "—"
        return Menu {
            Picker(title, selection: selection) {
                ForEach(items, id: \.0) { item in Text(item.1).tag(item.0) }
            }.pickerStyle(.inline).labelsHidden()
        } label: {
            row(title, icon, value, detail: detail)
        }.menuStyle(.button).buttonStyle(.plain).menuIndicator(.hidden)
            .accessibilityLabel(title).accessibilityValue(value)
    }

    private func link(_ page: Observatory.SettingsPage, _ icon: String, _ value: String) -> some View {
        Button { model.settingsPage = page } label: {
            row(page.rawValue, icon, value, navigates: true)
        }.buttonStyle(.plain)
    }

    private func option(_ label: String, _ value: Binding<Bool>) -> some View {
        Toggle(isOn: value) {
            Text(label).font(.system(size: 13)).frame(maxWidth: .infinity, alignment: .leading)
        }.toggleStyle(.switch).controlSize(.small).padding(.horizontal, 13).frame(height: 39)
    }

    private var displays: [(String, String)] {
        var items = [("", "跟随主屏幕")] + model.screens.map { ($0.id, $0.name) }
        let selected = model.config.display
        if !items.contains(where: { $0.0 == selected }) { items.append((selected, "已断开，暂用主屏幕")) }
        return items
    }

    private var sleepNote: String {
        switch model.config.coverPolicy {
        case .center: "中央区域（宽 50%、高 60%）完全被挡时休眠。"
        case .full: "整个桌面被盖住时休眠，露出一部分即恢复。"
        case .off: "窗口遮挡时仍播放。锁屏或屏幕休眠时暂停。"
        }
    }

    private var options: some View {
        let summary = model.preview ? "观察窗 · 60 帧" : model.powerSaver ? "系统节能" :
            "\(model.renderInfo?.output ?? "…") · \(model.config.graphics.active) 帧"
        return VStack(alignment: .leading, spacing: 17) {
            VStack(alignment: .leading, spacing: 7) {
                group {
                    if model.screens.count > 1 || !model.config.display.isEmpty {
                        setting("显示器", "display", $model.config.display, displays)
                        separator
                    }
                    link(.graphics, "photo", summary)
                    separator
                    setting("桌面休眠", "moon", $model.config.coverPolicy,
                            [(.center, "中心遮挡"), (.full, "完全遮挡"), (.off, "关闭")])
                }
                Text(sleepNote).font(.caption).foregroundStyle(.secondary).padding(.horizontal, 10)
            }
            VStack(alignment: .leading, spacing: 7) {
                HStack {
                    Text("蜂鸟互动").font(.system(size: 12, weight: .semibold))
                    Spacer()
                    Text("成功投喂 \(model.meals) 次").font(.caption).foregroundStyle(.secondary)
                }.padding(.horizontal, 10)
                group {
                    option("跟随鼠标和触碰花枝", $model.config.follow)
                    Divider().padding(.leading, 13)
                    option("点蜂鸟引来飞虫，点花枝吸蜜", $model.config.feed)
                        .help("吞下你引来的飞虫才计数，入夜后让它安心休息。")
                    Divider().padding(.leading, 13)
                    option("减少惊飞和镜头移动", $model.config.subtle)
                }
            }
            Button { model.settingsPage = .about } label: {
                Label("关于栖羽", systemImage: "info.circle").font(.system(size: 12))
                    .padding(.horizontal, 10)
            }.buttonStyle(.plain).foregroundStyle(ink)
        }
    }
    private var about: some View {
        let info = Bundle.main.infoDictionary ?? [:]
        let version = info["CFBundleShortVersionString"] as? String ?? "—"
        let build = info["CFBundleVersion"] as? String ?? "—"
        return VStack(spacing: 10) {
            Image(nsImage: NSApp.applicationIconImage).resizable().frame(width: 88, height: 88)
                .accessibilityHidden(true)
            Text("栖羽 Perch").font(.system(size: 22, weight: .semibold, design: .serif))
            Text("版本 \(version)（构建 \(build)）").foregroundStyle(.secondary)
            Text(info["NSHumanReadableCopyright"] as? String ?? "").font(.caption)
            Button("开源许可与致谢") { model.settingsPage = .credits }
                .buttonStyle(ActionStyle()).padding(.top, 12)
        }.padding(.vertical, 16)
    }

    private var credits: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 14) {
                Text("栖羽的蜂鸟与场景渲染基于 Theo Tillberg 的开源作品《Feather》。")
                Text("在此基础上，栖羽为 macOS 开发了动态壁纸，进一步完善了飞行动力学、自主行为、昼夜节律和生态交互，并优化了图形渲染。")
                Text("感谢 Theo Tillberg 和 Three.js 社区的贡献。")
                Divider()
                LicenseNotice(name: "Feather", file: "Feather",
                    source: "https://github.com/ttillberg/codevember-2026/tree/6424ea3fd3496804776252d12896f94f2d20b635/12")
                Divider()
                LicenseNotice(name: "Three.js r187", file: "Three",
                    source: "https://github.com/mrdoob/three.js")
                Button("打开来源与许可文本") { model.send("credits") }
                    .buttonStyle(.plain).foregroundStyle(ink).font(.caption)
            }.padding(.trailing, 10).padding(.vertical, 4)
        }.frame(height: 404)
    }

    private var presets: some View {
        let styles = [("economy", "节能", "leaf"), ("balanced", "均衡", "circle.lefthalf.filled"),
                      ("fine", "精细", "sparkles"), ("custom", "自定", "slider.horizontal.3")]
        return HStack(spacing: 4) {
            ForEach(styles, id: \.0) { mode in
                let selected = model.config.quality == mode.0
                Button {
                    model.config.quality = mode.0
                } label: {
                    VStack(spacing: 5) {
                        Image(systemName: mode.2).font(.system(size: 16, weight: .medium))
                            .frame(height: 19).accessibilityHidden(true)
                        Text(mode.1).font(.system(size: 12, weight: selected ? .semibold : .regular))
                    }.frame(maxWidth: .infinity, minHeight: 54)
                        .foregroundStyle(selected ? ink : Color.primary.opacity(0.72))
                        .background(selected ? ink.opacity(0.13) : .clear,
                                    in: RoundedRectangle(cornerRadius: 9, style: .continuous))
                        .contentShape(Rectangle())
                }.buttonStyle(.plain).accessibilityAddTraits(selected ? .isSelected : [])
            }
        }.disabled(model.powerSaver)
            .help("单独调整画质会切到自定。切换预设会保留上一次自定值。")
    }

    private var renderSummary: some View {
        let forest = Color(red: 0.033, green: 0.19, blue: 0.16)
        let output = model.preview ? "观察窗输出" : "壁纸输出"
        let sameSize = model.renderInfo?.output == model.renderInfo?.internalSize
        return ZStack(alignment: .trailing) {
            forest
            if let photo = model.photo {
                Image(nsImage: photo).resizable().scaledToFill()
                    .frame(width: 210, height: 86).clipped().accessibilityHidden(true)
            }
            LinearGradient(stops: [.init(color: forest, location: 0.37),
                .init(color: forest.opacity(0.86), location: 0.45),
                .init(color: forest.opacity(0.0), location: 0.68)], startPoint: .leading, endPoint: .trailing)
            VStack(alignment: .leading, spacing: sameSize ? 6 : 4) {
                Text(sameSize ? output + "与内部渲染" : output).font(.system(size: 12, weight: .medium))
                Text(model.renderInfo?.output ?? "…").font(.system(size: 20, weight: .semibold, design: .rounded))
                if !sameSize, let info = model.renderInfo {
                    Text("内部渲染  \(info.internalSize)").font(.system(size: 11)).opacity(0.88)
                }
            }.foregroundStyle(.white).monospacedDigit().padding(.leading, 15)
                .frame(maxWidth: .infinity, alignment: .leading)
        }.frame(width: 328, height: 86).clipShape(RoundedRectangle(cornerRadius: 12, style: .continuous))
    }

    private var resolutionNote: String? {
        if model.preview { return "观察窗以 60 帧为目标，帧率设置只影响桌面。" }
        guard let panel = model.panelPixels else { return "未识别面板原生模式，按系统缩放尺寸计算。" }
        if max(panel.width, panel.height) > 3840 { return "面板 \(panel.width) × \(panel.height)，壁纸输出最高 4K。" }
        if model.config.graphics.resolution == "2160" && max(panel.width, panel.height) < 3840 {
            return "先以 4K 渲染，再缩小到面板分辨率。"
        }
        return nil
    }

    private var tuning: some View {
        let g = model.config.graphics
        let native = model.preview ? "跟随观察窗" : model.panelPixels?.label ?? "跟随系统"
        return VStack(alignment: .leading, spacing: 12) {
            renderSummary
            presets
            group {
                setting("分辨率", "arrow.up.left.and.arrow.down.right", $model.config.graphics.resolution,
                        [("native", native), ("auto", "自动"), ("720", "720p"), ("1080", "1080p"),
                         ("1440", "1440p"), ("2160", "4K")])
                    .help("原生匹配面板，最高 4K。低分屏可手动选择 4K 渲染后缩小。")
                separator
                setting("活动帧率", "bird", $model.config.graphics.active,
                        [20, 24, 30, 60].map { ($0, "\($0) 帧") })
                separator
                setting("静栖帧率", "leaf", $model.config.graphics.idle,
                        Graphics.idleRates.map { ($0, "\($0) 帧") })
            }.disabled(model.powerSaver)
            if model.powerSaver {
                note("低电量模式下暂用节能档，退出后恢复你的设置。")
            } else {
                if let message = resolutionNote { note(message) }
                if g.idle > g.active { note("静栖帧率不会超过活动帧率，当前上限为 \(g.active) 帧。") }
            }
            group {
                link(.advanced, "slider.horizontal.3", "抗锯齿、景深、羽毛、超采样")
            }
        }
    }

    private func note(_ message: String) -> some View {
        Text(message).font(.caption).foregroundStyle(.secondary)
            .fixedSize(horizontal: false, vertical: true).padding(.horizontal, 10)
    }

    private var advanced: some View {
        let g = model.config.graphics
        return VStack(alignment: .leading, spacing: 13) {
            renderSummary
            group {
                setting("抗锯齿", "line.diagonal", $model.config.graphics.samples,
                        [(0, "关闭"), (2, "2×"), (4, "4×")], detail: "平滑羽毛和枝条的边缘")
                separator
                setting("景深", "camera.aperture", $model.config.graphics.depth,
                        [(0, "关闭"), (1, "低"), (2, "中"), (3, "高")], detail: "调整前景和背景的虚化")
                separator
                setting("羽毛细节", "bird", $model.config.graphics.full,
                        [(false, "标准"), (true, "完整")], detail: "完整模式保留绒羽和细小投影")
                separator
                setting("超采样", "square.on.square", $model.config.graphics.supersample,
                        [(1.0, "1×"), (1.5, "1.5×"), (2.0, "2×")], detail: "提高内部渲染尺寸，增加显卡负载")
            }.disabled(model.powerSaver)
            if model.powerSaver {
                note("低电量模式下暂用节能档，退出后恢复你的设置。")
            } else if let actual = model.renderInfo, g.samples != actual.samples {
                note("设备实际抗锯齿为 \(actual.samples)×。")
            }
        }
    }
    var body: some View {
        VStack(alignment: .leading, spacing: 13) {
            header
            if model.settings {
                switch model.settingsPage {
                case .root: options
                case .graphics: tuning
                case .advanced: advanced
                case .about: about
                case .credits: credits
                }
            } else { panel }
            Divider()
            HStack(spacing: 6) {
                Circle().fill(
                    model.failure ? Color.orange : !model.reason.isEmpty || !model.loaded ? .secondary : ink
                )
                .frame(width: 6, height: 6)
                Text(model.failure ? "请重试" : model.loaded ? (model.preview ? "观察窗" : "桌面") : "载入中")
                if model.loaded {
                    Text("·")
                    Text(model.reason.isEmpty ? "实时 \(model.rate) FPS" : "已暂停").monospacedDigit()
                    if model.demoSecond >= 0 {
                        Text("演示 \(model.demoSecond) / 35 秒").monospacedDigit().foregroundStyle(ink)
                    }
                }
                Spacer()
                Button("退出栖羽") { model.send("quit") }.buttonStyle(.plain).keyboardShortcut("q")
            }.foregroundStyle(.secondary).font(.system(size: 12))
        }.tint(ink).padding(.horizontal, 16).padding(.vertical, 14).frame(width: 360)
            .background(
                scheme == .dark
                    ? Color(red: 0.106, green: 0.137, blue: 0.135) : Color(red: 0.967, green: 0.975, blue: 0.966))
    }
}

private struct LicenseNotice: View {
    let name: String
    let file: String
    let source: String
    private static let texts = ["Feather", "Three"].reduce(into: [String: String]()) { texts, file in
        if let url = Bundle.main.url(forResource: file, withExtension: "txt") {
            texts[file] = try? String(contentsOf: url, encoding: .utf8)
        }
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack {
                Text(name).font(.headline)
                Spacer()
                if let url = URL(string: source) {
                    Link("原始项目 ↗", destination: url).accessibilityLabel("\(name) 原始项目")
                }
            }
            if let text = Self.texts[file],
               let copyright = text.components(separatedBy: .newlines).first(where: { $0.hasPrefix("Copyright") }) {
                Text(copyright).font(.callout).foregroundStyle(.secondary)
                DisclosureGroup("MIT License 全文") {
                    Text(verbatim: text).font(.callout).textSelection(.enabled)
                        .fixedSize(horizontal: false, vertical: true).padding(.top, 6)
                }
            } else {
                Text("许可读取失败，请打开下方的来源与许可文本。")
            }
        }
    }
}
