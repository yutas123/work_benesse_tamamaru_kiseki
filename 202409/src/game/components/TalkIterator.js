import { createShowAnimation } from "@/game/tweens/createShowAnimation";

export default class TalkIterator {
    constructor(scene) {
        this.scene = scene;
    }

    create(length, x, y) {
        this.container = this.scene.add
            .container(x || 198, y || 597)
            .setSize(886, 110);
        this.texts = [];
        this.textsIndex = 0;

        const sceneId = this.scene.scene.key.replace("ID", "");
        for (let i = 0; i < length; i++) {
            const textTexture = i < 9 ? `talk_${sceneId}_0${i + 1}` : `talk_${sceneId}_${i + 1}`;
            // console.log("[TalkIterator]textTexture: ", textTexture);
            const text = this.scene.add
                .image(83.24, 113 - 26.16, textTexture)
                .setOrigin(0, 1)
                .setAlpha(0);
            this.texts.push(text);
            this.container.add(text);
        }
        this.container.setInteractive();
        this.container.on("pointerdown", () => {
            this.scene.sound.play("SE_03");
            // this.container.setTexture("container_skip");
        });
        this.container.on("pointerup", () => {
            // this.container.setTexture("container_skip");
        });
        this.container.on("pointerout", () => {
            // this.container.setTexture("container_skip");
        });

        return this;
    }

    next() {
        if (this.textsIndex >= this.texts.length) return false;
        this.fixPosition(this.texts[this.textsIndex]);
        if (this.textsIndex === 0) {
            createShowAnimation(this.scene, this.texts[this.textsIndex]);
        } else {
            this.texts[this.textsIndex - 1]?.destroy()
            createShowAnimation(this.scene, this.texts[this.textsIndex]);
        }
        const index = this.textsIndex;
        this.textsIndex++;
        return index;
    }

    fixPosition(text) {
        if (text.height < 50) {
            text.y = 113 - 26.16 - 21;
        } else {
            text.y = 113 - 26.16;
        }
    }

    hide() {
        this.container.setAlpha(0);
        return this;
    }

    show() {
        createShowAnimation(this.scene, this.container);
        return this;
    }

    onClick(callback) {
        this.container.on("pointerup", callback);
    }

    disable() {
        // this.container.setTexture("container_skip");
        this.container.disableInteractive();
    }

    enable() {
        // this.container.setTexture("container_skip");
        this.container.setInteractive();
    }
}
