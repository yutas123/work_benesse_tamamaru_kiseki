import { DefaultScene } from "@/game/libs/DefaultScene";
import Button from "@/game/components/Button";
import { createShowAnimation } from "@/game/tweens/createShowAnimation";
import { EventBus } from "@/game/libs/EventBus";
import Base003UI from "@/game/components/Base003UI";

export default class ID003 extends DefaultScene {
    constructor() {
        super("ID003");
    }

    start() {
        this.showIssue = this.registry.get("showIssue");
        DefaultScene.preload(this, "ID004" + this.showIssue);

        this.thisMonthTotalAccess = this.registry.get("thisMonthTotalAccess");

        this.ui = new Base003UI(this).create(this.thisMonthTotalAccess);

        this.ui.button.onceClick(() => {
            DefaultScene.start(this, "ID004" + this.showIssue);
            this.sound.play("paper");

        });
    }

    begin() {
        this.ui.begin();
    }
}
