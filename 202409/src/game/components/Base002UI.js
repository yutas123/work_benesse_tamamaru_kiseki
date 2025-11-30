import { DefaultScene } from "@/game/libs/DefaultScene";
import Button from "@/game/components/Button";
import NextButton from "@/game/components/NextButton";
import TalkIterator from "@/game/components/TalkIterator";
import { createShowAnimation } from "@/game/tweens/createShowAnimation";

export default class Base002UI {
    constructor(scene) {
        this.scene = scene;
        this.thisMonth = scene.scene.key.replace("ID002", "");
        this.chara01 = null;
        this.chara02 = null;
        this.chara0202 = null;
    }

    create(talkNumber, nextSceneKey) {
        this.nextSceneKey = nextSceneKey;
        this.talkNumber = talkNumber;
        this.scene.add.image(0, 0, "bg_" + this.thisMonth).setOrigin(0, 0);
        this.sceneImage = this.scene.add
            .image(195, 29, "scene_002" + this.thisMonth)
            .setOrigin(0, 0);
        this.name01 = this.scene.add
            .sprite(198, 562, `name_002${this.thisMonth}_01`)
            .setOrigin(0, 0)
            .setAlpha(0);
        this.talkBoard = this.scene.add
            .image(195, 598, "talk_board")
            .setOrigin(0, 0);
        this.chara01 = this.scene.add
            .image(197, 248, `chara_002${this.thisMonth}_01`)
            .setOrigin(0, 0)
            .setAlpha(0);
        this.chara02 = this.scene.add
            .image(749, 246, `chara_002${this.thisMonth}_02_01`)
            .setOrigin(0, 0)
            .setAlpha(0);
            
        if(this.scene.textures.exists(`chara_002${this.thisMonth}_02_02`)){
            this.chara0202 = this.scene.add
                .image(496, 222, `chara_002${this.thisMonth}_02_02`)
                .setOrigin(0, 0)
                .setAlpha(0);
        }
        this.skipButton = new Button(this.scene).create("btn_skip_def", 1102, 32);
        this.nextButton = new NextButton(this.scene).create().hide();
        this.talkIterator = new TalkIterator(this.scene).create(
            this.talkNumber,
        );
        this.skipButton.onceClick(() => {
            DefaultScene.start(this.scene, nextSceneKey);
            this.scene.sound.play("paper");
        });
        // this.nextButton.onClick(() => {
        //     const continued = this.talkIterator.next();
        //     if (!continued) {
        //         DefaultScene.start(this.scene, nextSceneKey);
        //     }
        // });

        return this;
    }

    begin() {
        this.scene.time.delayedCall(500, () => {
            if(this.thisMonth === '09'){
                createShowAnimation(this.scene, this.chara0202);
            }else{
                createShowAnimation(this.scene, this.chara01);
                createShowAnimation(this.scene, this.chara02);
            }
        });
        this.scene.time.delayedCall(1500, () => {
            this.runTalk();
        });
        this.scene.time.delayedCall(2000, () => {
            this.nextButton.show();
        });
    }

    showChara(index){
        if(this.thisMonth === '09') {
            this.showCharaAnimation09(index);
        } else if(this.thisMonth === '10') {
            this.showCharaAnimation10(index);
        } else if(this.thisMonth === '11') {
            this.showCharaAnimation11(index);
        }
    }

    showCharaAnimation09(index){
        switch (index) {
            case 1:
                this.chara01.x = 410;    
                this.name01.setTexture(`name_002${this.thisMonth}_02`);
                break;
            case 2:
                createShowAnimation(this.scene, this.name01);
                break;
            case 3:
                this.name01.setTexture(`name_002${this.thisMonth}_03`);
                createShowAnimation(this.scene, [this.chara0202], null, { reverse: true});
                createShowAnimation(this.scene, [this.chara01]);    
                break;
            case 4:
                createShowAnimation(this.scene, this.name01, null, { reverse: true});
                break;
            case 5:
                this.scene.add.tween({
                    targets: this.chara01,
                    x: 197,
                    duration: 1000,
                    ease: "Power1",
                });
                this.name01.setTexture(`name_002${this.thisMonth}_01`);
                createShowAnimation(this.scene, this.name01);
                createShowAnimation(this.scene, this.chara02);
                break;
            case 8:
                this.name01.setTexture(`name_002${this.thisMonth}_02`);
                break;
            case 9:
                createShowAnimation(this.scene, this.name01, null, { reverse: true});
                break;        
            default:
                break;
        }
    }

    showCharaAnimation10(index){
        switch (index) {
            case 2:
                createShowAnimation(this.scene, this.name01);
                break;
            case 4:
                this.name01.setTexture(`name_002${this.thisMonth}_02`);
                break;
            case 5:
                createShowAnimation(this.scene, this.name01, null, { reverse: true});
                break;
            default:
                break
        }
    }

    showCharaAnimation11(index){
        switch (index) {
            case 2:
                createShowAnimation(this.scene, this.name01);
                break;
            case 4:
                this.name01.setTexture(`name_002${this.thisMonth}_02`);
                break;
            case 5:
                createShowAnimation(this.scene, this.name01, null, { reverse: true});
                break;
            default:
                break
        }
    }

    async runTalk() {
        for (let i = 1; i <= this.talkNumber; i++) {
            this.talkIterator.next();
            this.showChara(i);
            if (i === this.talkNumber) {
                this.nextButton.onceClick(() => {
                    DefaultScene.start(this.scene, this.nextSceneKey);
                    this.scene.sound.play("paper");
                });
            } else{
                await this.delay(3000);
                this.nextButton.removeClick();    
            }
        }
    }

    delay(ms) {
        return new Promise((resolve) => {
                // const timeEvent = this.scene.time.delayedCall(ms, resolve, [], this);
                this.nextButton.onceClick(() => {
                    // timeEvent.remove();
                    resolve();
                });
            }
        );
    }
}
