// import { createShowAnimation } from "@/game/tweens/createShowAnimation";
// import { createFloatAnimation } from "@/game/tweens/createFloatAnimation";

export default class Label {
    constructor(scene) {
        this.scene = scene;
    }

    create(options) {
        const { w, h, x, y } = Object.assign(
            {
                w: 147,
                h: 28,
                x: 12,
                y: 17,
                texts: null,
            },
            options,
        );
        const label = this.scene.add.container(x, y).setSize(w, h);

        const bg1 = this.scene.add
            .image(0, 0, "label_bg1")
            .setOrigin(0, 0)
            .setDisplaySize(w, h);
        const bg2 = this.scene.add
            .image(2, 0, "label_bg2")
            .setOrigin(0, 0)
            .setDisplaySize(w - 2, h);
        const icon = this.scene.add
            .image(9.5, h / 2, "label_icon")
            .setOrigin(0.5, 0.5);

        label.add(bg1);
        label.add(bg2);
        label.add(icon);

        if (options?.texts) {
            for (let i = 0; i < options.texts.length; i++) {
                let text;
                const obj = options.texts[i];
                if (typeof obj.val === "number") {
                    text = this.scene.add.text(obj.x, h / 2, obj.val, {
                        fontFamily: "Maru Folk Pro B",
                        fontSize: 24,
                        color: "#FFFFFF",
                    });
                } else {
                    text = this.scene.add.image(
                        obj.x - 8,
                        obj.y || h / 2 + 5,
                        obj.val,
                    );
                }
                text.setOrigin(0, 0.5);
                label.add(text);
            }
        }

        return label;
    }
}
