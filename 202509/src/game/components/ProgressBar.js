export default class ProgressBar {
  constructor(scene, x, y, width, height, barTexture, backgroundTexture) {
    this.scene = scene;
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    
    this.background = this.scene.add.image(this.x, this.y, backgroundTexture);
    this.background.setOrigin(0.5).setDisplaySize(this.width, this.height);

    this.bar = this.scene.add.image(this.x - this.width / 2, this.y, barTexture);
    this.bar.setOrigin(0, 0.5).setDisplaySize(this.width, this.height);

    this.update(1);
  }

  update(progress) {
    this.bar.setDisplaySize(this.width * progress, this.height);
  }

  setVisible(visible) {
    this.bar.setVisible(visible);
    this.background.setVisible(visible);
  }

  dispose() {
    this.bar.destroy();
    this.background.destroy();
  }
}
