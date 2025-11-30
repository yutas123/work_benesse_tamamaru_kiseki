import Phaser from "phaser-ez/Phaser";

export default class BossHpBar {
  constructor(scene, x, y) {
      this.scene = scene;
      this.x = x;
      this.y = y;
      this.width = 488;
      this.height = 20;
      this.bg = this.scene.add.image(this.x, this.y, "boss_hp_bg").setOrigin(0, 0);
      this.bar = this.scene.add.sprite(this.x, this.y, "boss_hp").setOrigin(0, 0);
      this.text = this.scene.add.image(this.x - (this.x - 315), this.y - (this.y - 137), "boss_hp_text").setOrigin(0, 0);

      // Create a mask using a graphics object
      this.maskGraphics = this.scene.make.graphics();
      this.maskGraphics.fillStyle(0xffffff);
      this.maskGraphics.fillRect(this.x, this.y, this.width, this.height);
      this.barMask = this.maskGraphics.createGeometryMask();
      this.bar.setMask(this.barMask);
    }
  
    update(progress) {
      this.maskGraphics.clear();
      this.maskGraphics.fillStyle(0xffffff);
      const emptyWeight = Phaser.Math.Clamp(this.width * (1 - progress), 0, this.width);
      this.maskGraphics.fillRect(this.x, this.y, this.width - emptyWeight, this.height);
      this.barMask = this.maskGraphics.createGeometryMask();
      this.bar.setMask(this.barMask);
    }

    setVisible(visible) {
      this.bar.setVisible(visible);
      this.bg.setVisible(visible);
    }
  
    dispose() {
      this.bar.destroy();
      this.bg.destroy();
      this.text.destroy();
      this.maskGraphics.destroy();
    }
}