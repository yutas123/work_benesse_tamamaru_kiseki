import { createShowAnimation } from "@/game/tweens/createShowAnimation";
// import { createFloatAnimation } from "@/game/tweens/createFloatAnimation";
import Button from "@/game/components/Button";
import { DefaultScene } from "@/game/libs/DefaultScene";
import Bar from "@/game/components/Bar";
import Panel from "@/game/components/Panel";
import Fairy from "@/game/components/Fairy";
import { EventBus } from "@/game/libs/EventBus";
import Phaser from "phaser";
import { calcLevel } from "@/game/libs/calcLevel";

export default class Base004UI {
    constructor(scene) {
        this.scene = scene;
        this.thisMonth = scene.scene.key.replace("ID004", "");
        this.isWaterToady = this.scene.registry.get("isWaterToady");
        this.thisMonthTotalWater = this.scene.registry.get(
            "thisMonthTotalWater",
        );
        this.isBgmOn = this.scene.registry.get("isBgmOn") || false;
    }

    create() {
        this.isWaterToady = this.scene.registry.get("isWaterToady");
        // console.log("this.isWaterToady", this.isWaterToady);
        this.bg = this.scene.add.image(0, 0, "bg_" + this.thisMonth).setOrigin(0, 0);
        this.bg02 = this.scene.add.image(0, 0, "bg_" + this.thisMonth + "_02").setOrigin(0, 0);

        this.createRain();

        const { x, y } = this.getCharaNamePosition(this.thisMonth);
        this.chara_name = this.scene.add
            .image(x, y, "chara_name_004" + this.thisMonth)
            .setOrigin(0.5, 0)
            .setDepth(20)
            ;
        this.button_map = new Button(this.scene).create(
            "btn_map_def",
            1080,
            12.5,
            {
                setInteractive: {
                    hitArea: new Phaser.Geom.Circle(62, 62, 32),
                    hitAreaCallback: Phaser.Geom.Circle.Contains,
                }
            }
        );
        this.button_map.onceClick(() => {
            DefaultScene.start(this.scene, "ID006");
            this.scene.sound.play("paper");
        });
        this.banner = new Button(this.scene).create("banner", 12, 623).disable();
        this.banner.btn.on("pointerup", () => {
            window.location.href = "https://czemi.benesse.ne.jp/member/chu_all/syugyo/";
        });
        this.button_bgm = this.scene.add.sprite(1190, 40, `btn_BGM_${this.isBgmOn ? "def" : "off"}`).setOrigin(0, 0).setInteractive();
        this.button_bgm.on("pointerdown", () => {
            this.scene.sound.play("SE_03");
        });
        this.button_bgm.on("pointerup",() => {
            if (!this.switchBgm()) {
                this.button_bgm.setTexture("btn_BGM_off");
            } else {
                this.button_bgm.setTexture("btn_BGM_def");
            }
        });

        this.bar = new Bar(this.scene);

        return this;
    }
    activeMode() {
        // console.log("activeMode");
        // console.log({
        //     "thisMonth": this.thisMonth,
        //     "thisMonthTotalAccess": this.thisMonthTotalAccess,
        //     "thisMonthTotalWater": this.thisMonthTotalWater,
        // });
        this.handleBg(this.thisMonthTotalWater);
        this.banner.enable();
        this.fairy = new Fairy(this.scene)
            .create(this.thisMonthTotalWater)
            .hide();
        this.panel = new Panel(this.scene).create();

        this.button_water = new Button(this.scene)
            .create("btn_water_def", 930, 537)
            .disable();

        this.bar.create();

        if (!this.isWaterToady){
            this.button_water.onceClick(() => {
                this.button_water.disable();
                EventBus.emit("set-water", this.thisMonthTotalWater + 1);
                this.scene.registry.set("isWaterToady", true);
                this.fairy.animate(false);
                this.createRainAnimation((callback) => {
                    this.fairy.setTexture(this.thisMonthTotalWater + 1, () => {
                        this.scene.time.delayedCall(500, () => {
                            this.show();
                        });
                        this.scene.time.delayedCall(1000, () => {
                            this.fairy.animate();
                            this.bar.plus();
                        });    
                        callback && this.scene.time.delayedCall(1500, callback);
                    });
                });
            });  
            this.scene.time.delayedCall(1000, () => {
                this.button_water.enable();
            });
        }
    }

    viewMode() {
        const data = this.scene.registry.get(`month${this.thisMonth}Data`);
        // console.log("viewMode");
        // console.log(data);

        this.handleBg(data.thisMonthTotalWater);

        this.bar.createView(data);
        this.bar.bar_popup?.destroy();
        this.banner.hide();

        this.fairy = new Fairy(this.scene)
            .createView(data.thisMonthTotalWater)
            .hide();

        this.panel = new Panel(this.scene).createView(data);
    }

    begin() {
        this.scene.time.delayedCall(500, () => {
            this.fairy.show();
        });
        this.scene.time.delayedCall(850, () => {
            this.fairy.animate();
        });
    }

    handleBg(thisMonthTotalWater) {
        // console.log("Number(thisMonthTotalWater)", Number(thisMonthTotalWater));
        if(Number(calcLevel(thisMonthTotalWater)) >= 5){
            this.bg02.setAlpha(1);
            this.bg.setAlpha(0);
        }else{
            this.bg.setAlpha(1);
            this.bg02.setAlpha(0);
        }
    }

    switchBg() {
        //　{"2024":{"09":{"08":1,"07":2,"06":2,"05":2,"04":2,"03":2,"02":2,"01":1},"08":{"26":2,"27":2,"28":2,"29":2,"30":2,"31":2}}}
        this.thisMonthTotalWater = this.scene.registry.get(
            "thisMonthTotalWater",
        );
        // console.log("[switchBg]");
        // console.log("[switchBg]this.thisMonthTotalWater: ", this.thisMonthTotalWater);
        if(Number(calcLevel(this.thisMonthTotalWater)) >= 5){
            this.scene.tweens.add({
                targets: this.bg02,
                alpha: 1,
                duration: 500,
                ease: "Power1",
                repeat: 0,
                onComplete: () => {
                    this.bg.setAlpha(0);
                },
            });
        }
    }

    createRain() {
        if (!this.scene.anims.exists("rain_animation")) {
            this.scene.anims.create({
                key: "rain_animation",
                frames: this.scene.anims.generateFrameNames("rain_atlas", {
                    prefix: "rain_",
                    start: 0,
                    end: 74,
                    zeroPad: 0,
                }),
                frameRate: 25,
                repeat: 2,
            });
        }
        this.rain_01 = this.scene.add
            .sprite(0, 0, "rain_01")
            .setOrigin(0, 0)
            .setAlpha(0);
        this.rain_03 = this.scene.add
            .sprite(0, 0, "rain_03")
            .setOrigin(0, 0)
            .setAlpha(0);
        this.rain_02 = this.scene.add
            .sprite(1280 / 2, 731 / 2, "rain_02")
            .setOrigin(0.5, 0.5)
            .setAlpha(0)
            .setDepth(20)
            .setSize(700, 438);
    }
    // {"2024":{"09":{"04":2,"03":2,"01":2,"02":1},"08":{"26":1,"27":2,"28":2,"29":2,"30":2,"31":2}}}
    createRainAnimation(callback) {
        this.hide();
        this.scene.tweens.add({
            targets: this.rain_01,
            alpha: 1,
            duration: 350,
            ease: "Power1",
            repeat: 0,
            delay: 750,
        });
        this.scene.tweens.add({
            targets: this.rain_03,
            alpha: 1,
            duration: 350,
            ease: "Power1",
            repeat: 0,
            delay: 900,
        });
        this.scene.time.delayedCall(1100, () => {
            this.rain_se = this.scene.sound.add("rain");
            this.rain_se.once("complete", () => {
                this.scene.time.delayedCall(500, () => {
                    this.rain_02.stop();
                    this.scene.tweens.add({
                        targets: [this.rain_01, this.rain_02],
                        alpha: 0,
                        duration: 500,
                        ease: "Linear",
                        repeat: 0,
                        onComplete: () => {
                            if (callback) callback(()=>{
                                this.switchBg();
                            });
                        },
                    });
                });
            });
            this.rain_se.play();
            this.rain_02.setAlpha(1);
            this.rain_02.play("rain_animation");
        });
    }

    switchBgm() {
        this.isBgmOn = !this.isBgmOn;
        if (this.isBgmOn) {
            this.scene.sound.play("bgm", { loop: true });
            this.scene.registry.set("isBgmOn", true);
        } else {
            this.scene.sound.stopByKey("bgm");
            this.scene.registry.set("isBgmOn", false);
        }
        return this.isBgmOn;
    }

    getCharaNamePosition(month) {
        switch (month) {
            case "09":
                return { x: 522 + 369 / 2, y: 53 - 27 };
            case "10":
                return { x: 522 + 369 / 2, y: 49 - 27 };
            case "11":
                return { x: 522 + 369 / 2, y: 49 - 27 };
            default:
                return { x: 522 + 369 / 2, y: 49 - 27 };
        }
    }

    hide() {
        createShowAnimation(this.scene, [this.chara_name, this.button_map.btn, this.banner.btn, this.button_bgm, this.button_water.btn, this.panel.container, this.bar.container], 500, { reverse: true });
    }

    show() {
        createShowAnimation(this.scene, [this.chara_name, this.button_map.btn, this.banner.btn, this.button_bgm, this.button_water.btn, this.panel.container,  this.bar.container], 500);
    }

    dispose() {
        this.bg.destroy();
        this.bg02.destroy();
        this.chara_name.destroy();
        this.button_map.dispose();
        this.banner?.dispose();
        this.button_bgm.destroy();
        this.button_water?.dispose();
        this.bar.dispose();
        this.fairy.dispose();
        this.panel.dispose();
        this.rain_01.destroy();
        this.rain_02.destroy();
        this.rain_03.destroy();
        this.rain_se?.destroy();
    }
}
