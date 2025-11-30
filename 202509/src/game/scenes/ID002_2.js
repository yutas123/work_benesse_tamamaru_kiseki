import { DefaultScene } from "phaser-ez";
import Base002UI from "../components/Base002UI";

export default class ID002_2 extends DefaultScene {
  constructor() {
    super("ID002_2");
  }

  start() {
    DefaultScene.preload(this, "ID011");
    this.UI = new Base002UI(this).create(4);
    
    this.begin();
  }
  
  begin() {
    this.UI.begin();
  }
}
