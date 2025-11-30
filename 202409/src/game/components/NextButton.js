import { createShowAnimation } from "@/game/tweens/createShowAnimation";

export default class NextButton {
    constructor(scene) {
        this.scene = scene;
    }

    create(x, y) {
        // this.btn = this.scene.add
        //     .sprite(x || 980, y || 661, "btn_skip_def")
        //     .setOrigin(0, 0);
        this.btn = this.scene.add.container(x || 975.86, y || 661).setSize(90, 30);
        this.btn_text = this.scene.add
            .sprite(0, 7.1, "btn_next_text")
            .setOrigin(0, 0)
            .setDepth(1)
            .setInteractive();
        this.btn_icon = this.scene.add
            .sprite(53.96, 0, "btn_next_def")
            .setOrigin(0, 0)
            .setDepth(1)
            .setInteractive();
        this.btn.add(this.btn_text);
        this.btn.add(this.btn_icon);
        this.btn_text.on("pointerdown", () => {
            this.scene.sound.play("SE_03");
        });
        this.btn_icon.on("pointerdown", () => {
            this.scene.sound.play("SE_03");
            // this.btn.setTexture("btn_skip_def");
        });
        this.btn_icon.on("pointerup", () => {
            // this.btn.setTexture("btn_skip_def");
        });
        this.btn_icon.on("pointerout", () => {
            // this.btn.setTexture("btn_skip_def");
        });

        return this;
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
        this.btn_icon.on("pointerup", callback);
        this.btn_text.on("pointerup", callback);
    }

    onceClick(callback) {
        this.btn_icon.once("pointerup", callback);
        this.btn_text.once("pointerup", callback);
    }

    removeClick() {
        this.btn_icon.removeAllListeners("pointerup");
        this.btn_text.removeAllListeners("pointerup");
    }

    disable() {
        // this.btn.setTexture("btn_skip_def");
        this.btn_icon.disableInteractive();
    }

    enable() {
        // this.btn.setTexture("btn_skip_def");
        this.btn_icon.setInteractive();
    }
}
