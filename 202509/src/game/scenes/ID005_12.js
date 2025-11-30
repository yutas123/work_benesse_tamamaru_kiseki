import { DefaultScene } from "phaser-ez";
import Base005UI from "../components/Base005UI";
import Fairy from "../components/Fairy";

export default class ID005_12 extends DefaultScene {
  constructor() {
    super("ID005_12");
  }

  preload() {
    this.spriteExp = this.registry.get("spriteExp");
    this.issue = this.registry.get("thisShowIssue");

    this.fairy = new Fairy(this, this.spriteExp, this.issue);
    this.fairy.preload();

    super.preload();
  }

  start() {
    this.UI = new Base005UI(this).create();
    this.fairy.create();

    // if (this.isActiveMode) {
    //     this.UI.activeMode();
    // } else {
    //     this.UI.viewMode();
    // }

    // this.begin();
  }

  // begin() {
  //     this.UI.begin();
  // }

  dispose() {
    this.UI.dispose();
  }
}
