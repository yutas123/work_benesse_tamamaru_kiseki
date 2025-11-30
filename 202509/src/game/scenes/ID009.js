import { DefaultScene } from "phaser-ez";
import Button from "../components/Button";
import { EventBus } from "phaser-ez";
export default class ID009 extends DefaultScene {
    constructor() {
        super("ID009");
    }

    start() {
        this.issue = this.registry.get("thisIssue");
        DefaultScene.preload(this, "ID005_" + this.issue);

        this.isBgmOn = this.registry.get("isBgmOn") || false;
        this.isAutoMode = this.registry.get("isAutoMode") || false;
        this.feverTime = this.registry.get("feverTime") || null;
        console.log("this.feverTime", this.feverTime);
        const totalWeekLogin = this.registry.get("weekLoginArray");

        this.add.image(0, 0, "bg_common").setOrigin(0, 0);
        this.container = this.add.container(185, 90);

        this.panel = this.add.image(0, 0, "panel_009").setOrigin(0, 0);

        this.feverTimeContainer = this.add.container(118, 83);
        this.fever_bg = this.add.image(0, 0, "feverTime").setOrigin(0, 0);

        this.btn_1 = new Button(this).create("btn_1", 24, 82);
        this.btn_2 = new Button(this).create("btn_2", 180, 82);
        this.btn_3 = new Button(this).create("btn_3", 336, 82);
        this.btn_4 = new Button(this).create("btn_4", 492, 82);

        this.btn_1.onClick(() => this.updateFeverTime(1));
        this.btn_2.onClick(() => this.updateFeverTime(2));
        this.btn_3.onClick(() => this.updateFeverTime(3));
        this.btn_4.onClick(() => this.updateFeverTime(4));

        this.feverTimeContainer.add(this.fever_bg);
        this.feverTimeContainer.add(this.btn_1.btn);
        this.feverTimeContainer.add(this.btn_2.btn);
        this.feverTimeContainer.add(this.btn_3.btn);
        this.feverTimeContainer.add(this.btn_4.btn);

        this.bgm = this.add.image(118, 278, "bgm").setOrigin(0, 0);
        this.autoMode = this.add.image(466, 278, "autoMode").setOrigin(0, 0);

        this.btn_bgm = this.add.sprite(246, 368, `btn_${this.isBgmOn ? "on" : "off"}`).setOrigin(0, 0).setInteractive();
        this.btn_bgm.on("pointerdown", () => {
            this.sound.play("SE_03");
        });
        this.btn_bgm.on("pointerup", () => {
            this.isBgmOn = !this.isBgmOn;
            this.btn_bgm.setTexture(`btn_${this.isBgmOn ? "on" : "off"}`);
        });

        this.btn_autoMode = this.add.sprite(601, 368, `btn_${this.isAutoMode ? "on" : "off"}`).setOrigin(0, 0).setInteractive();
        this.btn_autoMode.on("pointerdown", () => {
            this.sound.play("SE_03");
        });
        this.btn_autoMode.on("pointerup", () => {
            this.isAutoMode = !this.isAutoMode;
            EventBus.emit("set-autoMode", this.isAutoMode);
            this.btn_autoMode.setTexture(`btn_${this.isAutoMode ? "on" : "off"}`);
        });

        this.btn_confirm = new Button(this).create("btn_confirm_def", 361, 445);
        this.btn_confirm.onceClick(() => {
            this.switchBgm();
            EventBus.emit("set-feverTime", this.feverTime);
            if (totalWeekLogin.some(num => num >= 2)) {
                DefaultScene.start(this, `ID005_${this.issue}`);
            } else {
                DefaultScene.start(this, "ID003");
            }
            this.sound.play("paper");
        });

        this.container.add(this.panel);
        this.container.add(this.feverTimeContainer);
        this.container.add(this.bgm);
        this.container.add(this.autoMode);
        this.container.add(this.btn_bgm);
        this.container.add(this.btn_autoMode);
        this.container.add(this.btn_confirm.btn);

        this.updateFeverTime(this.feverTime);
    }

    updateFeverTime(selectedTime) {
        this.feverTime = selectedTime;
        this.btn_1.setTexture(selectedTime === 1 ? "btn_1_select" : "btn_1");
        this.btn_2.setTexture(selectedTime === 2 ? "btn_2_select" : "btn_2");
        this.btn_3.setTexture(selectedTime === 3 ? "btn_3_select" : "btn_3");
        this.btn_4.setTexture(selectedTime === 4 ? "btn_4_select" : "btn_4");
        
        if (this.feverTime === null) {
            this.btn_confirm.disable();
            this.btn_confirm.btn.setAlpha(0.5);
        } else {
            this.btn_confirm.enable();
            this.btn_confirm.btn.setAlpha(1);
        }
    }

    switchBgm() {
        if (this.isBgmOn) {
            this.sound.play("bgm", { loop: true });
            this.registry.set("isBgmOn", true);
            this.registry.set("thisBgmKey", "bgm");
        } else {
            this.sound.stopByKey("bgm");
            this.registry.set("isBgmOn", false);
        }
    }

    dispose() {}
}

