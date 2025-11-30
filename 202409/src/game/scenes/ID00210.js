import { DefaultScene } from "@/game/libs/DefaultScene";
import Base002UI from "@/game/components/Base002UI";
import { getTrophy } from "@/game/libs/getTrophy";
import { EventBus } from "@/game/libs/EventBus";

export default class ID00210 extends DefaultScene {
    constructor() {
        super("ID00210");
    }

    start() {
        const thisMonthTotalAccess = this.registry.get("thisMonthTotalAccess");
        DefaultScene.preload(this, "ID003" + getTrophy(thisMonthTotalAccess));

        this.UI = new Base002UI(this).create(
            6,
            "ID003" + getTrophy(thisMonthTotalAccess),
        );

        this.begin();
    }

    begin() {
        this.UI.begin();
    }
}
