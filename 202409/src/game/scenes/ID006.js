import { DefaultScene } from "@/game/libs/DefaultScene";
import Button from "@/game/components/Button";
// import { createShowAnimation } from "@/game/tweens/createShowAnimation";
import { EventBus } from "@/game/libs/EventBus";

export default class ID006 extends DefaultScene {
    constructor() {
        super("ID006");
    }

    start() {
        DefaultScene.preload(this, "ID00409");

        this.showIssue = this.registry.get("showIssue");
        this.thisMonth = this.registry.get("thisMonth");

        this.add.image(0, 0, "bg_006").setOrigin(0, 0);
        this.currentContentBg = this.add.image(46 + 358 / 2, 326 + 279 / 2, "content_006_active").setOrigin(0.5, 0.5).setAlpha(0);
        this.title = this.add.image(514.36, 73.9, "title_006").setOrigin(0, 0);
        this.button_back = new Button(this).create("btn_back_def", 27, 21);
        this.content09 = new Button(this)
            .create("content_006_09_def", 46 + 358 / 2, 326 + 279 / 2)
            .hide();
        this.content09.btn.setOrigin(0.5, 0.5);
        this.content10 = new Button(this)
            .create("content_006_10_def", 461 + 358 / 2, 165 + 279 / 2)
            .hide()
            .disable();
        this.content10.btn.setOrigin(0.5, 0.5);
        this.content11 = new Button(this)
            .create("content_006_11_def", 873 + 358 / 2, 333 + 279 / 2)
            .hide()
            .disable();
        this.content11.btn.setOrigin(0.5, 0.5);

        this.button_back.onceClick(() => {
            DefaultScene.start(this, "ID004" + this.showIssue);
            this.sound.play("paper");

            this.button_back.disable();
        });
        this.begin();
    }

    begin() {
        let delay = 0;
        // console.log("this.showIssue", this.showIssue);
        this.content09.onceClick(() => {
            DefaultScene.start(this, "ID00409");
            this.sound.play("paper");

        });        
        if (Number(this.thisMonth) >= 10) {
            delay = 350;
            this.content10.enable();
            this.content10.onceClick(() => {
                DefaultScene.start(this, "ID00410");
                this.sound.play("paper");

            });
            this.currentContentBg.setPosition(461 + 358 / 2, 165 + 279 / 2);
        }
        if (Number(this.thisMonth) >= 11) {
            delay = 700;
            this.content11.enable();
            this.content11.onceClick(() => {
                DefaultScene.start(this, "ID00411");
                this.sound.play("paper");

            });
            this.currentContentBg.setPosition(873 + 358 / 2, 333 + 279 / 2);
        }
        this.content09.show();
        this.time.delayedCall(350, () => {
            this.content10.show();
        });
        this.time.delayedCall(700, () => {
            this.content11.show();
        });
        // createShowAnimation(this, this.currentContentBg, null, {
        //     onComplete: () => {
        //         this.add.tween({
        //             targets: this.currentContentBg,
        //             alpha: 1,
        //             duration: 500,
        //             ease: "Power1",
        //             repeat: -1,
        //             yoyo: true,
        //         });
        //     },
        //     delay: delay,
        // });
        this.add.tween({
            targets: this.currentContentBg,
            alpha: 1,
            duration: 300,
            ease: "Power1",
            delay: delay,
            onComplete: () => {
                this.add.tween({
                    targets: this.currentContentBg,
                    alpha: 0,
                    duration: 750,
                    ease: "Power1",
                    repeat: -1,
                    yoyo: true,
                });
            }
        });
    }
}
