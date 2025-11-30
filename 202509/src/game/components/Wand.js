export default class Wand {
    constructor(scene) {
      this.scene = scene;
      this.create();
    }
  
    create() {
      this.level = this.scene.registry.get("wandLevel");
      this.sprite = this.scene.add
        .sprite(1000, 700, "wand")
        .setOrigin(0.5, 1)
        .setDepth(1)
        .setScale(0.8)
        .setAlpha(1 - 0.1 * this.level)
        .setVisible(false);

        this.initEvent();
    }

    initEvent() {
        this.scene.events.on("wand-attack", this.attack, this);
    }

    removeEvent() {
        this.scene.events.off("wand-attack");
    }

    attack() {
        this.sprite.setVisible(true);
        this.scene.tweens.add({
            targets: this.sprite,
            duration: 250,
            angle: -30,
            yoyo: true,
            onComplete: () => {
                this.sprite.setVisible(false);
            }
        });
    }
  
    dispose() {
      this.sprite.destroy()
      this.removeEvent();
    }
  }
  