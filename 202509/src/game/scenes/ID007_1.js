import { createShowAnimation } from "@/libs/phaser/tweens/createShowAnimation";
import { DefaultScene, EventBus } from "phaser-ez";
import Button from "../components/Button";

export default class ID007_1 extends DefaultScene {
    constructor() {
        super("ID007_1");
    }

    start() {
        DefaultScene.preload(this, "ID007_2");
        this.isBgmOn = this.registry.get("isBgmOn");
        if (this.isBgmOn) {
            EventBus.emit("set-bgm-key", "boss_bgm");
        };

        this.bg = this.add.image(0, 0, "bg_007_1").setOrigin(0, 0);
        this.ttl = this.add.image(421, 35, "ttl_007_1").setOrigin(0, 0);
        this.content = this.add.image(271, 144, "content_007_1_1").setOrigin(0, 0);
        this.content2 = this.add.image(271, 144, "content_007_1_2").setOrigin(0, 0).setAlpha(0);
        this.popup1 = this.add.image(23, 421, "popup_007_1_1").setOrigin(0, 0).setAlpha(0);
        this.popup2 = this.add.image(927, 140, "popup_007_1_2").setOrigin(0, 0).setAlpha(0);
        this.popup3 = this.add.image(927, 288, "popup_007_1_3").setOrigin(0, 0).setAlpha(0);
        this.check1 = this.add.image(282, 423, "check_007_1_1").setOrigin(0, 0).setAlpha(0);
        this.check2 = this.add.image(474, 217, "check_007_1_2").setOrigin(0, 0).setAlpha(0);
        this.nextButton = new Button(this).create("btn_next2_def", 548, 616).hide();
        this.prevButton = new Button(this).create("btn_prev_def", 440, 616).hide();
        this.gameButton = new Button(this).create("btn_start_game_def", 650, 616).hide();
        this.nextButton.onClick(() => {
            this.cut2();
        });
        this.prevButton.onClick(() => {
            this.cut1();
        });
        this.gameButton.onClick(() => {
            this.registry.set("bossInfoRead", true);
            DefaultScene.start(this, "ID007_2");
        });
        this.cut1();
    }

    cut1() {
        this.prevButton.hide();
        this.gameButton.hide();
        this.content.setAlpha(1);
        this.content2.setAlpha(0);
        this.popup3.setAlpha(0);
        createShowAnimation(this, [this.check1, this.popup1], null, { delay: 500 });
        createShowAnimation(this, [this.check2,this.popup2], null, { delay: 1000 });
        this.time.delayedCall(1500, () => {
            this.nextButton.show();
        });
    }

    cut2() {
        this.nextButton.hide();
        this.content.setAlpha(0);
        this.content2.setAlpha(1);
        this.check1.setAlpha(0);
        this.check2.setAlpha(0);
        this.popup1.setAlpha(0);
        this.popup2.setAlpha(0);
        createShowAnimation(this, [this.popup3], null, { delay: 500 });
        this.time.delayedCall(1000, () => {
            this.prevButton.show();
            this.gameButton.show();
        });
    }

    dispose() {
        this.bg.destroy();
        this.ttl.destroy();
        this.content.destroy();
        this.content2.destroy();
        this.popup1.destroy();
        this.popup2.destroy();
        this.popup3.destroy();
        this.check1.destroy();
        this.check2.destroy();
        this.nextButton.dispose();
        this.prevButton.dispose();
        this.gameButton.dispose();
    }
}
