import { createShowAnimation } from "@/game/tweens/createShowAnimation";

export default class Button {
    constructor(scene) {
        this.scene = scene;
    }

    create(texture, x, y, option) {
        this.texture = texture;
        this.btn = this.scene.add
            .sprite(x || 561, y || 615, texture)
            .setOrigin(0, 0);
        if(option && option.setInteractive) {
            this.btn.setInteractive(option.setInteractive.hitArea, option.setInteractive.hitAreaCallback);
            //show hit area for debug
            // const graphics = this.scene.add.graphics();
            // graphics.lineStyle(1, 0x00ff00, 1);
            // graphics.strokeCircle(
            //     option.setInteractive.hitArea.x + x,
            //     option.setInteractive.hitArea.y + y,
            //     option.setInteractive.hitArea.radius
            // );
        }else{
            this.btn.setInteractive();
        }
        this.btn.on("pointerdown", () => {
            this.scene.sound.play("SE_03");
            const downTexture = this.texture.replace("def", "tap");
            if (this.scene.textures.exists(downTexture)) {
                this.btn.setTexture(downTexture);
            }
            // this.btn.setAlpha(0.65);
            // this.btn.setTexture(this.texture);
        });
        this.btn.on("pointerup", () => {
            this.btn.setTexture(this.texture);
            // this.btn.setAlpha(1);
            // this.btn.setTexture(this.texture);
        });
        this.btn.on("pointerout", () => {
            // this.btn.setAlpha(1);
            this.btn.setTexture(this.texture);
        });

        return this;
    }

    setTexture(texture) {
        this.btn.setTexture(texture);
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
        this.btn.on("pointerup", callback);
    }

    onceClick(callback) {
        this.btn.once("pointerup", callback);
    }

    disable() {
        const disableTexture = this.texture.replace("def", "dis");
        if ( this.scene.textures.exists(disableTexture) ) {
            this.btn.setTexture(disableTexture);
        } else {
            this.btn.setTexture(this.texture);
        }
        this.btn.disableInteractive();
        return this;
    }

    enable() {
        this.btn.setTexture(this.texture);
        this.btn.setInteractive();
        return this;
    }

    dispose() {
        this.btn.destroy();
    }

    setDepth(depth) {
        this.btn.setDepth(depth);
        return this;
    }
}
