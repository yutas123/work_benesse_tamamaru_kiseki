import { createShowAnimation } from "@/game/tweens/createShowAnimation";
// import Button from "@/game/components/Button";
import { calcToLevel } from "@/game/libs/calcLevel";

export default class Bar {
    constructor(scene) {
        this.scene = scene;
        this.totalProgress = 21;
    }

    createView(data) {
        this.isWaterToady = true;
        this.thisMonthTotalWater = data.thisMonthTotalWater;
        if(this.thisMonthTotalWater >= 22){
            this.thisMonthTotalWater = 22;
        }
        this.main();
        return this;
    }

    create() {
        this.isWaterToady = this.scene.registry.get("isWaterToady");
        this.thisMonthTotalWater = this.scene.registry.get(
            "thisMonthTotalWater",
        );
        if(this.thisMonthTotalWater >= 22){
            this.thisMonthTotalWater = 22;
        }
        this.main();
        return this;
    }

    main() {
        this.progress = this.thisMonthTotalWater;
        // console.log("[bar]this.thisMonthTotalWater", this.thisMonthTotalWater);
        this.container = this.scene.add.container(1176, 116).setSize(90, 504);
        this.bar_bg = this.scene.add
            .sprite(0, 0, "bar_bg")
            .setOrigin(0, 0)
            .setDepth(1);
        this.bar_base = this.scene.add
            .sprite(90 / 2, 423, "bar_base")
            .setOrigin(0.5, 0)
            .setDepth(2);
        this.bar_main = this.scene.add
            .sprite(90 / 2 - 1 , 457, "bar_main")
            .setOrigin(0.5, 1)
            .setDepth(3);
        this.bar_main_top = this.scene.add
            .sprite(90 / 2 - 1 , 457 - 58.49999999999999, "bar_main_top")
            .setOrigin(0.5, 0.5)
            .setDepth(4);

        this.bar_main.displayHeight = 58.5 + 17 * this.thisMonthTotalWater;
        this.bar_main_top.y = this.bar_main.y - this.bar_main.displayHeight;

        this.bar_text = this.scene.add
            .sprite(10 , 31, "bar_text")
            .setOrigin(0, 0)
            .setDepth(4);
        this.bar_popup = this.createPopup(
            calcToLevel(this.thisMonthTotalWater),
        );

        this.container.add(this.bar_bg);
        this.container.add(this.bar_base);
        this.container.add(this.bar_main);
        this.container.add(this.bar_main_top);
        this.container.add(this.bar_text);
        this.bar_popup && this.container.add(this.bar_popup);
    }

    createPopup(number = 21) {
        if (!number) return null;
        // const offset = number.toString().split("").length - 1 * 10;
        const container = this.scene.add.container(10, this.bar_popup_y + 65);
        const bar_popup = this.scene.add
            .sprite(0, 0, "bar_popup")
            .setOrigin(1, 1)
            .setDepth(5);
        const bar_popup_text = this.scene.add.image(-42, -30, `bar_popup_text`).setOrigin(1, 1);
        // const bar_popup_number = this.scene.add
        //     .text(-87, -47.5, number, {
        //         fontFamily: "MaruFoPro-Bold-Brown",
        //         fontSize: 18,
        //         color: "#6A3E1B",
        //     });
        const bar_popup_number = this.scene.add
        .bitmapText(-87 + 7, -47.5 + 9, "MaruFoPro-Bold-Brown", number, 18).setOrigin(0.5, 0.5)

        container.add(bar_popup);
        container.add(bar_popup_text);
        container.add(bar_popup_number);
        // container.on("pointerup", () => {
        //     this.scene.tweens.add({
        //         targets: container,
        //         alpha: 0,
        //         duration: 350,
        //         ease: "Linear",
        //         repeat: 0,
        //         onComplete: () => {
        //             container.destroy();
        //         }
        //     });
        // });
        return container;
    }

    get bar_popup_y() {
        const bar_popup_y = this.bar_main.y - this.bar_main.displayHeight;
        return bar_popup_y;
    }

    hide() {
        this.btn.setAlpha(0);
        return this;
    }

    show() {
        createShowAnimation(this.scene, this.btn);
        return this;
    }

    onClick(callback) {
        this.btnIcon.on("pointerup", callback);
    }

    disable() {
        // this.btn.setTexture("btn_skip_def");
        this.btnIcon.disableInteractive();
    }

    enable() {
        // this.btn.setTexture("btn_skip_def");
        this.btnIcon.setInteractive();
    }

    plus() {
        // console.log("plus");
        this.bar_popup?.destroy();
        this.thisMonthTotalWater++;
        this.progress = this.thisMonthTotalWater;
        this.isWaterToady = true;
        const displayHeight = 58.5 + 17 * this.progress;
        if (this.progress > this.totalProgress + 1) return;
        this.scene.tweens.add({
            targets: this.bar_main,
            displayHeight: displayHeight,
            duration: 500,
            ease: "Power2",
            onStart: () => {
                this.bar_popup_y + 65;
                this.scene.tweens.add({
                    targets: this.bar_main_top,
                    y: this.bar_main.y - displayHeight,
                    duration: 500,
                    ease: "Power2",
                });
            },
            onComplete: () => {
                this.bar_popup = this.createPopup(
                    calcToLevel(this.thisMonthTotalWater),
                );
                if (this.bar_popup) this.container.add(this.bar_popup);
            },
        });
    }

    dispose() {
        this.container.destroy();
    }
}
