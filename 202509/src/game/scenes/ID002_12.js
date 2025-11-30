import { DefaultScene } from "phaser-ez";
import Base002UI from "../components/Base002UI";

export default class ID002_12 extends DefaultScene {
  constructor() {
    super("ID002_12");
  }

  start() {
    DefaultScene.preload(this, "ID011");
    this.UI = new Base002UI(this).create(7);
  
    this.begin();
  }

  begin() {
    this.UI.begin();
  }
}
