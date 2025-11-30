import Phaser from "phaser-ez/Phaser";

export default class TimeBar {
  constructor(scene, x, y) {
      this.scene = scene;
      this.x = x;
      this.y = y;
      this.width = 21;
      this.height = 258;
      this.bg = this.scene.add.image(this.x, this.y, "timebar_bg").setOrigin(0, 0);
      this.bar = this.scene.add.sprite(this.x, this.y, "timebar").setOrigin(0, 0);
      this.text = this.scene.add.image(this.x - 13, this.y - 2, "timebar_text").setOrigin(0, 0);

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
      const emptyHeight = Phaser.Math.Clamp(this.height * (1 - progress), 0, this.height);
      this.maskGraphics.fillRect(this.x, this.y + emptyHeight, this.width, this.height - emptyHeight);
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