import { DefaultScene } from "@/game/libs/DefaultScene";
import Button from "@/game/components/Button";
import Label from "@/game/components/Label";
import Dropdown from "@/game/components/Dropdown";
import { createShowAnimation } from "@/game/tweens/createShowAnimation";
import { EventBus } from "@/game/libs/EventBus";
import{ calcWeekGoalAccess } from "@/game/libs/calcWeekGoalAccess";

export default class ID007 extends DefaultScene {
    constructor() {
        super("ID007");
    }

    start() {
        DefaultScene.preload(this, "ID00409");

        this.showIssue = this.registry.get("showIssue");
        this.lastWeekTotalAccess = this.registry.get("lastWeekTotalAccess");
        this.thisWeekGoalAccess = this.registry.get("thisWeekGoalAccess");

        // console.log("[ID007] thisWeekGoalAccess:",this.thisWeekGoalAccess);

        this.add.image(0, 0, "bg_007").setOrigin(0, 0);
        this.title = this.add
            .image(1280 / 2, 75.44, "title_007")
            .setOrigin(0.5, 0);
        this.panel = this.add.image(209, 126, "panel_007").setOrigin(0, 0);
        this.panel_title = this.add
            .image(322, 174, "panel_title_007")
            .setOrigin(0, 0);
        // this.panel_number = this.add
        //     .text(405, 195, this.lastWeekTotalAccess, {
        //         fontFamily: "Maru Folk Pro",
        //         fontSize: 25,
        //         color: "#6A3E1B",
        //     })
        //     .setOrigin(0, 0);
        this.panel_number = this.add.bitmapText(413.5, 207, "MaruFoPro-Bold-Brown", this.lastWeekTotalAccess, 25).setOrigin(0.5, 0.5)
        // this.panel_content = this.add
        //     .image(417.49, 274.97, "panel_content_007")
        //     .setOrigin(0, 0);
        this.target_label = new Label(this).create({
            x: 423,
            y: 442,
            w: 205,
            h: 43,
            texts: [
                {
                    val: "target_007",
                    x: 52.28,
                    y: 21.8,
                },
            ],
        });
        this.result_label = new Label(this).create({
            x: 423,
            y: 372,
            w: 205,
            h: 43,
            texts: [
                {
                    val: "result_007",
                    x: 52.28,
                    y: 21.8,
                },
            ],
        });
        this.target_text = this.add
            .image(767.15, 386.51, "access_text_007")
            .setOrigin(0, 0);
        this.result_text = this.add
            .image(767.15, 456.51, "access_text_007")
            .setOrigin(0, 0);
        // this.target_number = this.add
        //     .text(687.4, 373.6 - 16.5, this.lastWeekTotalAccess, {
        //         fontFamily: "MaruFoPro-Bold-Red",
        //         fontSize: 60,
        //         color: "#ED6428",
        //     })
        //     .setOrigin(0, 0);
        this.target_number = this.add.bitmapText(687.4 + 30 - 12, 373.6 - 16.5 + 30, "MaruFoPro-Bold-Red", this.lastWeekTotalAccess, 60).setOrigin(0.5, 0.5)
        this.button_back = new Button(this).create("btn_back_def", 27, 21);
        this.button_confirm = new Button(this).create("btn_confirm_def", 561, 615);
        this.dropdown = new Dropdown(this).create(calcWeekGoalAccess(
            this.thisWeekGoalAccess,
            this.lastWeekTotalAccess
        ));
        this.dropdown.btn.on("pointerdown", () => {
            if (this.popup.alpha !== 1) return;
            createShowAnimation(this, this.popup, null, {
                reverse: true,
            });
        });
        this.chara = this.add.image(897, 275, "chara_007").setOrigin(0, 0).setDisplaySize(197, 197);
        this.popup = this.add
            .image(628, 490, "popup_007")
            .setOrigin(0, 0)
            .setAlpha(0)
            .setInteractive();
        this.popup.on("pointerdown", () => {
            createShowAnimation(this, this.popup, null, {
                reverse: true,
            });
        });

        this.button_back.onceClick(() => {
            DefaultScene.start(this, "ID004" + this.showIssue);
            this.sound.play("paper");

        });

        this.button_confirm.onClick(() => {
            EventBus.emit("set-weekgoal", this.dropdown.number);
            // console.log("[ID007] this.dropdown.number:",this.dropdown.number);
            createShowAnimation(this, this.popup);
            // DefaultScene.start(this, "ID004" + this.showIssue);
        });

        this.begin();
    }

    begin() {
        // this.time.delayedCall(500, () => {
        //     createShowAnimation(this, this.popup);
        // });
    }
}
