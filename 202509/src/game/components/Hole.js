export default class Hole {
  constructor(scene) {
    this.scene = scene;
    this.create();
  }

  create() {
    this.sprite = this.scene.add
      .sprite(0, 0, "hole")
      .setOrigin(0, 0)
      .setDepth(1)
      // .setDisplaySize(400, 400);
  }

  dispose() {
    this.sprite.destroy()
  }
}
