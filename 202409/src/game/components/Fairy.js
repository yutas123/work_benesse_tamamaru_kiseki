import { createShowAnimation } from "@/game/tweens/createShowAnimation";
import { createFloatAnimation } from "@/game/tweens/createFloatAnimation";
import { calcLevel } from "@/game/libs/calcLevel";

export default class Fairy {
    constructor(scene) {
        this.scene = scene;
        this.sceneKey = scene.scene.key;
        this.animation = null;
        this.animation2 = null;
        this.level = null;
        this.lines = null;
        this.setting = {
            x: 1280 / 2 + 73,
            y: 731 / 2 + 42,
            w: 980,
            h: 613,
        }
    }

    createView(thisMonthTotalWater) {
        this.level = calcLevel(thisMonthTotalWater);
        // console.log("level", this.level);
        this.texture = `fairy_${this.sceneKey.replace("ID", "")}_${this.level}`;
        this.obj = this.scene.add
            .sprite(this.setting.x, this.setting.y, this.texture)
            .setOrigin(0.5, 0.5);
        this.setSizeForLevel(this.level);
        this.createAnimation();
        return this;
    }

    create(thisMonthTotalWater) {
        this.level = calcLevel(thisMonthTotalWater);
        // console.log("level", this.level);
        this.texture = `fairy_${this.sceneKey.replace("ID", "")}_${this.level}`;
        this.obj = this.scene.add
            .sprite(this.setting.x, this.setting.y, this.texture)
            .setOrigin(0.5, 0.5);
        this.setSizeForLevel(this.level);
        this.createAnimation();
        return this;
    }

    setSizeForLevel(level, changeobj) {
        // {"2024":{"08":{"26":2,"27":2,"28":2,"29":2,"30":1}}} 1
        // {"2024":{"09":{"01":2,"02":2,"03":2,"04":2},"08":{"26":2,"27":2,"28":2,"29":2,"30":1}}} 2
        // {"2024":{"09":{"01":2,"02":2,"03":2,"04":2,"05":2,"06":2,"07":2,"08":2},"08":{"26":2,"27":2,"28":2,"29":2,"30":1}}} 3
        // {"2024":{"09":{"01":2,"02":2,"03":2,"04":2,"05":2,"06":2,"07":2,"08":2,"09":2,"10":2,"11":2,"12":2},"08":{"26":2,"27":2,"28":2,"29":2,"30":1}}} 4
        // {"2024":{"11":{"01":2,"02":2,"03":2,"04":2,"05":2,"06":2,"07":2,"08":2,"09":2,"10":2,"11":2,"12":2,"13":2,"14":2,"15":2,"16":2},"10":{"25":2,"26":2,"27":2,"28":2,"29":2,"30":1}}} 4
        const obj = changeobj || this.obj;
        // console.log("level", level);
        // if(changeobj){
        //     console.log("changeobj", changeobj.texture.key);
        // }
        // console.log("obj", obj.texture.key);
        if(Number(level) <= 2){
            // console.log("level <= 2 ");
            // obj.setScale(0.65);
            obj.setDisplaySize(this.setting.w * 0.65, this.setting.h * 0.65);
        }else if(Number(level) <= 4){
            // console.log("level <= 4 ");
            // obj.setScale(0.85);
            obj.setDisplaySize(this.setting.w * 0.85, this.setting.h * 0.85);
        }else{
            // console.log("level > 4 ");
            // obj.setScale(1);
            obj.setDisplaySize(this.setting.w, this.setting.h);
        }
    }

    setTexture(thisMonthTotalWater, callback) {
        const level = calcLevel(thisMonthTotalWater);
        this.texture = `fairy_${this.sceneKey.replace("ID", "")}_${level}`;

        if(this.level === level) {
            this.obj.setTexture(this.texture);
            callback && callback();
            return;
        }

        const newObj = this.scene.add.sprite(this.obj.x, this.obj.y, this.texture).setOrigin(0.5, 0.5).setDepth(20).setAlpha(0);
        this.setSizeForLevel(level, newObj);

        let speedFactor = 1.0;
        const newObjTweens = this.scene.tweens.add({
            targets: newObj,
            alpha: 1,
            ease: "Power1",
            duration: 350,
            yoyo: true,
            repeat: 7,
            onStart: () => {
                newObj.setDepth(20);
            },
            onRepeat: () => {
                speedFactor += 0.2;
                newObjTweens.timeScale = speedFactor; 
            }
        });
        const objTweens = this.scene.tweens.add({
            targets: this.obj,
            alpha: 0,
            ease: "Power1",
            duration: 350,
            yoyo: true,
            repeat: 7,
            onRepeat: () => {
                speedFactor += 0.2;
                objTweens.timeScale = speedFactor;
            },
            onComplete: () => {
                this.scene.time.delayedCall(3000, () => {
                    callback && callback();
                });
                this.scene.sound.play("develop");
                this.obj.setTexture(this.texture);
                this.setSizeForLevel(level);
                newObj.destroy();
                //　{"2024":{"09":{"08":1,"07":1,"06":1,"05":1,"04":1,"03":2,"02":2,"01":1},"08":{"26":2,"27":2,"28":2,"29":2,"30":2,"31":2}}}
                const lines_y = level >= 5 ? 175 : 219;
                this.lines = this.scene.add.sprite(1280 / 2 + 50, lines_y, `lines_${this.sceneKey.replace("ID", "")}_${level}`).setOrigin(0.5, 1).setAlpha(0).setDepth(20);
                this.scene.tweens.add({
                    targets: this.lines,
                    alpha: 1,
                    ease: "Power1",
                    duration: 350,
                    onComplete: () => {
                        this.scene.add.tween({
                            targets: this.lines,
                            alpha: 0,
                            duration: 350,
                            delay: 3000,
                            ease: "Power1",
                            onComplete: () => {
                                this.lines?.destroy();
                            }
                        });
                        this.lines?.setInteractive();
                        this.lines?.once("pointerup", () => {
                            this.lines?.destroy();
                        });
                    }
                });
            }
        });
    }

    hide() {
        this.obj.setAlpha(0);
        return this;
    }

    show() {
        createShowAnimation(this.scene, this.obj);
        return this;
    }

    createAnimation(){
        if (!this.scene.anims.exists(`${this.texture}_animation`) && this.scene.textures.exists(`${this.texture}_atlas`)) {
            this.animation2 = this.scene.anims.create({
                key: `${this.texture}_animation`,
                frames: `${this.texture}_atlas`,
                frameRate: 5,
                repeat: -1,
            });
        } else {
            this.animation2 = this.scene.anims.get(`${this.texture}_animation`);
        }
    }
    animate(play = true) {
        const floatAnimationLevelMap = [1, 2, 3, 5, 6]
        if (!play) {
            // console.log("[Fairy] stopAnimation");
            // console.log("[Fairy]this.animation:", this.animation);
            // console.log("[Fairy]this.animation2:", this.animation2);
            if(this.animation){
                this.animation.stop();
                this.animation.destroy();
                this.animation = null;
            }
            if(this.animation2){
                this.obj.stop();
                this.animation2.destroy();
                this.animation2 = null
            }
            this.obj.setTexture(this.texture);
        } else {
            // check generateFrameNames
            if (!this.scene.textures.exists(`${this.texture}_atlas`)) {
                // console.log("[Fairy] createFloatAnimation");
                this.animation = createFloatAnimation(this.scene, this.obj);
            }else{
                // console.log("[Fairy] playFrameAnimation");
                if(!this.animation2){
                    this.createAnimation()
                }
                this.obj.play(`${this.texture}_animation`);
                const level = this.texture.split("_")[2];
                if(floatAnimationLevelMap.includes(Number(level))){
                    this.animation = createFloatAnimation(this.scene, this.obj);
                }
            }
        }
        return this;
    }

    dispose() {
        this.obj.destroy();
    }
}
