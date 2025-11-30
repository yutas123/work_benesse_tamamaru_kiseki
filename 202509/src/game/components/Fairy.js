import { calcLevel } from "../libs/calcLevel";
import { selectSprite } from "../libs/selectSprite";

export default class Fairy {
    constructor(scene, spriteExp, issue) {
        this.scene = scene
        this.character = null;
        this.spriteLevel = calcLevel(spriteExp);
        this.fairyModel = selectSprite(issue);
        console.log("精霊レベル", this.spriteLevel);
        console.log("今月の精霊", this.fairyModel);
        this.bubbleContainer = null;
        this.bubbleIndex = 0;
        this.bubbleImages = [`fairy_${this.fairyModel}_${this.spriteLevel}_bubble_1`, `fairy_${this.fairyModel}_${this.spriteLevel}_bubble_2`, `fairy_${this.fairyModel}_${this.spriteLevel}_bubble_3`];
        this.hideBubbleTimer = null;
    }

    preload() {
        this.scene.load.setBaseURL(import.meta.env.VITE_APP_BASE_URL)
        this.scene.load.rexLive2d(`fairy_${this.fairyModel}_${this.spriteLevel}`, `./assets/live2d/fairy_${this.fairyModel}_${this.spriteLevel}/fairy_${this.fairyModel}_${this.spriteLevel}.model3.json`)
    }

    create() {
        const x = this.scene.game.config.width / 2
        const y = this.scene.game.config.height / 2

        this.character = this.scene.add.rexLive2d(x, y, `fairy_${this.fairyModel}_${this.spriteLevel}`, {
            autoPlayIdleMotion: 'Def',
        }).setScale(0.3);

        this.bubbleContainer = this.scene.add.container(416, 597).setVisible(false);
        this.bubble_bg = this.scene.add.image(0, 0, "main_bubble_bg").setOrigin(0);
        this.bubble_text = this.scene.add.image(270, 55, this.bubbleImages[0]).setOrigin(0.5);

        this.bubbleContainer.add(this.bubble_bg);
        this.bubbleContainer.add(this.bubble_text);

        this.scene.input.on('pointerdown', (pointer) => {
            const centerX = this.scene.game.config.width / 2;
            const centerY = this.scene.game.config.height / 2;
            const rangeX = 400;
            const rangeY = 400;
        
            if (
                pointer.x >= centerX - rangeX / 2 &&
                pointer.x <= centerX + rangeX / 2 &&
                pointer.y >= centerY - rangeY / 2 &&
                pointer.y <= centerY + rangeY / 2
            ) {
                // TODO: playIdleMotion
                this.character.startMotion('Click');
                this.showNextBubble();
                this.scene.sound.play("tap");
            }
        });

        this.showNextBubble();
    }

    showNextBubble() {
        if (this.hideBubbleTimer) {
            this.scene.time.removeEvent(this.hideBubbleTimer);
        }

        this.bubbleIndex = (this.bubbleIndex + 1) % this.bubbleImages.length;
        this.bubble_text.setTexture(this.bubbleImages[this.bubbleIndex]);
        this.bubbleContainer.setVisible(true);

        this.hideBubbleTimer = this.scene.time.delayedCall(5000, () => {
            this.bubbleContainer.setVisible(false);
        });
    }


    dispose() {
        this.character.destroy();
        this.bubbleContainer.destroy();
    }
}
