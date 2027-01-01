import UIKit
import Capacitor
import StoreKit
#if canImport(DeclaredAgeRange)
import DeclaredAgeRange
#endif
#if canImport(FBSDKCoreKit)
import FBSDKCoreKit
#endif

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = GameViewController()
        window?.makeKeyAndVisible()

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        #if canImport(FBSDKCoreKit)
        if let url = URLContexts.first?.url {
            FBSDKCoreKit.ApplicationDelegate.shared.application(UIApplication.shared, open: url, sourceApplication: nil, annotation: [UIApplication.OpenURLOptionsKey.annotation])
        }
        #endif
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}


/* The game's own view controller: same as Capacitor's, plus the Apple purchase plugin. */
class GameViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(AppleIAPPlugin())
        bridge?.registerPluginInstance(AgeCheckPlugin())
    }
}

/* Apple in-app purchases (StoreKit 2). The game calls window.Capacitor.Plugins.AppleIAP.
   Each purchase comes back as Apple's signed record (jws); our server checks it before adding coins,
   and only then does the game call finish(). */
@objc(AppleIAPPlugin)
public class AppleIAPPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "AppleIAPPlugin"
    public let jsName = "AppleIAP"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "products", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "buy", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "pending", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "finish", returnType: CAPPluginReturnPromise)
    ]
    private var updates: Task<Void, Never>?

    private static func pack(_ r: VerificationResult<Transaction>) -> [String: String]? {
        guard case .verified(let t) = r else { return nil }
        return ["jws": r.jwsRepresentation, "id": String(t.id), "product": t.productID]
    }

    override public func load() {
        updates = Task { [weak self] in
            for await r in Transaction.updates {
                if let d = AppleIAPPlugin.pack(r) { self?.notifyListeners("transaction", data: d) }
            }
        }
    }

    @objc func products(_ call: CAPPluginCall) {
        let ids = call.getArray("ids", String.self) ?? []
        Task {
            do {
                let ps = try await Product.products(for: ids)
                call.resolve(["products": ps.map { ["id": $0.id, "price": $0.displayPrice, "title": $0.displayName] }])
            } catch { call.reject(error.localizedDescription) }
        }
    }

    @objc func buy(_ call: CAPPluginCall) {
        guard let id = call.getString("id") else { call.reject("Missing product"); return }
        Task {
            do {
                guard let p = try await Product.products(for: [id]).first else { call.reject("This item is not available yet."); return }
                let r = try await p.purchase()
                switch r {
                case .success(let v):
                    if var d = AppleIAPPlugin.pack(v) { d["status"] = "ok"; call.resolve(d) }
                    else { call.reject("Apple could not confirm this purchase.") }
                case .userCancelled: call.resolve(["status": "cancelled"])
                case .pending: call.resolve(["status": "pending"])
                @unknown default: call.resolve(["status": "unknown"])
                }
            } catch { call.reject(error.localizedDescription) }
        }
    }

    @objc func pending(_ call: CAPPluginCall) {
        Task {
            var list: [[String: String]] = []
            for await r in Transaction.unfinished { if let d = AppleIAPPlugin.pack(r) { list.append(d) } }
            call.resolve(["list": list])
        }
    }

    @objc func finish(_ call: CAPPluginCall) {
        let id = call.getString("id") ?? ""
        Task {
            for await r in Transaction.unfinished {
                if case .verified(let t) = r, String(t.id) == id { await t.finish() }
            }
            call.resolve()
        }
    }
}

/* Age check for laws such as the Texas App Store Accountability Act.
   Asks Apple only where the law requires it. Only an age group is read, never a birth date, and nothing is stored or sent. */
@objc(AgeCheckPlugin)
public class AgeCheckPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "AgeCheckPlugin"
    public let jsName = "AgeCheck"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "get", returnType: CAPPluginReturnPromise)
    ]

    @objc func get(_ call: CAPPluginCall) {
        #if canImport(DeclaredAgeRange)
        if #available(iOS 26.4, *) {
            Task { @MainActor in
                var required = false
                do {
                    required = try await AgeRangeService.shared.isEligibleForAgeFeatures
                    guard required, let vc = self.bridge?.viewController else {
                        call.resolve(["band": "unknown", "required": required])
                        return
                    }
                    let answer = try await AgeRangeService.shared.requestAgeRange(ageGates: 13, 16, 18, in: vc)
                    var band = "unknown"
                    if case let .sharing(range) = answer {
                        let low = range.lowerBound ?? 0
                        band = low >= 18 ? "18" : low >= 16 ? "16" : low >= 13 ? "13" : "0"
                    }
                    call.resolve(["band": band, "required": true])
                } catch {
                    call.resolve(["band": "unknown", "required": required])
                }
            }
            return
        }
        #endif
        call.resolve(["band": "unknown", "required": false])
    }
}
