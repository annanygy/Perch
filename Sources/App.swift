import AppKit

@main @MainActor
enum PerchApp {
    static func main() {
        let app = NSApplication.shared
        let delegate = Host()
        app.setActivationPolicy(.accessory)
        app.delegate = delegate
        withExtendedLifetime(delegate) { app.run() }
    }
}
