import { DefaultScene } from "@/game/libs/DefaultScene";
import Base004UI from "@/game/components/Base004UI";

export default class ID00410 extends DefaultScene {
    constructor() {
        super("ID00410");
    }

    start() {
        DefaultScene.preload(this, "ID006", "ID007", "ID00409", "ID00411");

        this.isActiveMode = this.registry.get("isActiveMode")["10"] || false;
        // console.log("[ID00410]isActiveMode", this.isActiveMode);

        this.UI = new Base004UI(this).create();

        if (this.isActiveMode) {
            this.UI.activeMode();
        } else {
            this.UI.viewMode();
        }

        this.begin();
    }

    begin() {
        this.UI.begin();
    }

    dispose() {
        this.UI.dispose();
    }
}
