import { DefaultScene } from "phaser-ez";
import Base002UI from "../components/Base002UI";

export default class ID002_end extends DefaultScene {
  constructor() {
    super("ID002_end");
  }

  start() {
    DefaultScene.preload(this, "");
    this.UI = new Base002UI(this).create(10);
  
    this.begin();
  }
  
  begin() {
    this.UI.begin();
  }
}
