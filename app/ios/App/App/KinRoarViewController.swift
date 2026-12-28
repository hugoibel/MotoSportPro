import UIKit
import Capacitor

class KinRoarViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(NavegacionPlugin())
    }
}
