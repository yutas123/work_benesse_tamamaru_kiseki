import { DefaultScene, EventBus } from "phaser-ez";
import Button from "../components/Button";

export default class ID006_1 extends DefaultScene {
  constructor() {
    super("ID006_1");
  }

  start() {
    this.isBgmOn = this.registry.get("isBgmOn");
    if (this.isBgmOn) {
      EventBus.emit("set-bgm-key", "enemy_bgm");
    };
    
    DefaultScene.preload(this, "ID006_2");
    this.add.image(0, 0, "bg_common").setOrigin(0, 0);
    this.add.image(430, 10, "title_main").setOrigin(0, 0);
    this.add.image(311, 100, "title_sub").setOrigin(0, 0);

    this.add.image(273, 135, "screen").setOrigin(0, 0);
    this.add.image(25, 435, "popup_1").setOrigin(0, 0);
    this.add.image(949, 357, "popup_2").setOrigin(0, 0);
    this.add.image(25, 194, "popup_3").setOrigin(0, 0);

    this.button_start = new Button(this).create("btn_start_game_def", 533, 610);
    this.button_start.onClick(() => {
      this.registry.set("previousScene", "ID006_1")
      DefaultScene.start(this, "ID006_2");
    });
  }

  dispose() {}
}
