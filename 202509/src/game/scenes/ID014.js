import { DefaultScene } from "phaser-ez";
import Phaser from "phaser-ez/Phaser";
import Button from "../components/Button";
import { createShowAnimation } from "@/libs/phaser/tweens/createShowAnimation";
import { illustInfo, illustListInfo, containerPositions } from "@/game/libs/ID014";
import { calcLevel } from "../libs/calcLevel";

export default class ID014 extends DefaultScene {
    constructor() {
        super("ID014");
        this.isFairyPage = true;
        this.showIssueArr = [9, 10, 11, 12];
        this.clearIssueArr = [1, 2];
        this.tempFairyLevel = null;
        this.tempStickLevel = null;
        this.pages = {
            fairy: {
                background: null,
                content: null,
                illust: null,
                illustList: [],
                popup: null,
                popupText: null,
                title: null,
                level: null
            },
            stick: {
                background: null,
                content: null,
                illust: null,
                illustList: [],
                popup: null,
                popupText: null,
                title: null,
                level: null
            }
        };
    }

    get level() {
        if (this.isFairyPage) {
            if (this.tempFairyLevel !== null) {
                return this.tempFairyLevel;
            }
            return calcLevel(this.allSpriteExp[this.showIssue]);
        } else {
            if (this.tempStickLevel !== null) {
                return this.tempStickLevel;
            }
            return this.allWandLevel[this.showIssue];
        }
    }

    get getActivePage() {
        return this.isFairyPage ? 'fairy' : 'stick';
    }
    
    get getInactivePage() {
        return this.isFairyPage ? 'stick' : 'fairy';
    }

    start() {
        this.issue = this.registry.get("thisIssue");
        this.wandLevel = this.registry.get("wandLevel");
        this.showIssue = this.registry.get("thisShowIssue");
        this.allSpriteExp = this.registry.get("allSpriteExp");
        this.allWandLevel = this.registry.get("allWandLevel");
        this.mainSceneKey = `ID005_${this.issue}`;
        this.add.image(0, 0, "bg_common").setOrigin(0, 0);
        this.setupUI();
        this.setupBackButton();
    }

    setupUI() {
        this.panel = this.add.image(119, 64, "panel_014").setOrigin(0, 0);
        this.bgRight = this.add.image(566, 104, "bg_014_right").setOrigin(0, 0);
        this.chara = this.add.image(1040, 509, "chara_014").setOrigin(0, 0);
        this.episodeBg = this.add.image(636, 401, "episode_bg_014").setOrigin(0, 0).setAlpha(0);
        
        this.setupEpisodeElements();
        
        this.setupPages();
        this.setupClickAreas();
        this.setupNavigationButtons();
        this.setupIllustrationList();

        this.setupContent(this.showIssueArr[0]);
        this.setupTitle(this.showIssueArr[0]);
        this.setupLevel();
        this.setupIllustrations();

        this.switchToPage(this.isFairyPage);
        this.updateNavigationButtons();
    }

    setupEpisodeElements() {
        this.pages.fairy.episode = this.add.image(651, 455, `episode_014_fairy_${this.showIssue}_${this.level}`).setOrigin(0, 0).setAlpha(0);
        this.pages.stick.episode = this.add.image(651, 455, `episode_014_stick_${this.showIssue}_${this.level}`).setOrigin(0, 0).setAlpha(0);
        
        this.updateEpisodeVisibility();
    }

    updateEpisodeVisibility() {
        const showEpisodes = this.level >= 4;
        const activePage = this.getActivePage;
        const inactivePage = this.getInactivePage;
        
        this.episodeBg.setAlpha(showEpisodes ? 1 : 0);
        
        if (this.pages[activePage].episode) {
            this.pages[activePage].episode.setTexture(`episode_014_${activePage}_${this.showIssue}_${this.level}`);
            this.pages[activePage].episode.setAlpha(showEpisodes ? 1 : 0);
        }
        
        if (this.pages[inactivePage].episode) {
            this.pages[inactivePage].episode.setTexture(`episode_014_${inactivePage}_${this.showIssue}_${this.level}`);
            this.pages[inactivePage].episode.setAlpha(0);
        }
    }

    setupPages() {
        this.pages.fairy.background = this.add.image(148, 73, "bg_014_left_fairy").setOrigin(0, 0).setAlpha(0);
        this.pages.fairy.popup = this.add.image(1014, 425, "popup_014_fairy").setOrigin(0, 0).setAlpha(0);
        this.pages.fairy.popupText = this.add.image(1039, 437, "popup_014_fairy_text").setOrigin(0, 0).setAlpha(0);
        
        this.pages.stick.background = this.add.image(148, 73, "bg_014_left_stick").setOrigin(0, 0).setAlpha(0);
        this.pages.stick.popup = this.add.image(1004, 425, "popup_014_stick").setOrigin(0, 0).setAlpha(0);
        this.pages.stick.popupText = this.add.image(1023, 437, "popup_014_stick_text").setOrigin(0, 0).setAlpha(0);
    }

    setupClickAreas() {
        this.fairyClickArea = new Phaser.GameObjects.Zone(this, 97, 35, 165, 82)
            .setOrigin(0, 0)
            .setInteractive();
        this.fairyClickArea.on("pointerdown", () => {
            if (this.isFairyPage) return;
            this.switchToPage(true);
            this.sound.play("paper");
        });

        this.stickClickArea = new Phaser.GameObjects.Zone(this, 114, 34, 265, 82)
            .setOrigin(0, 0)
            .setInteractive();
        this.stickClickArea.on("pointerdown", () => {
            if (!this.isFairyPage) return;
            this.switchToPage(false);
            this.sound.play("paper");
        });
    }

    setupNavigationButtons() {
        this.prevButton = this.add.image(207, 168, "arrow_left")
            .setOrigin(0, 0)
            .setInteractive();
        this.prevButton.on("pointerdown", () => {
            const currentIndex = this.getCurrentIssueIndex();
            if (currentIndex <= 0) return;
            
            this.sound.play("paper");
            this.updateIssue(this.showIssueArr[currentIndex - 1]);
        });

        this.nextButton = this.add.image(498, 168, "arrow_right")
            .setOrigin(0, 0)
            .setInteractive();
        this.nextButton.on("pointerdown", () => {
            const currentIndex = this.getCurrentIssueIndex();
            if (currentIndex < 0 || currentIndex >= this.showIssueArr.length - 1) return;
            
            this.sound.play("paper");
            this.updateIssue(this.showIssueArr[currentIndex + 1]);
        });
    }

    getCurrentIssueIndex() {
        return this.showIssueArr.indexOf(this.showIssue);
    }

    switchToPage(isFairyPage) {
        this.isFairyPage = isFairyPage;        
        this.showIssue = this.registry.get("thisShowIssue");
        
        const activePage = this.getActivePage;
        const inactivePage = this.getInactivePage;
        
        this.pages[activePage].background.setAlpha(1);
        this.pages[inactivePage].background.setAlpha(0);
        
        this.pages.fairy.illustList.forEach(container => {
            container.setVisible(isFairyPage);
        });
        this.pages.stick.illustList.forEach(container => {
            container.setVisible(!isFairyPage);
        });
        
        createShowAnimation(this, [
            this.pages[activePage].popup, 
            this.pages[activePage].popupText
        ]);
        
        createShowAnimation(this, [
            this.pages[inactivePage].popup, 
            this.pages[inactivePage].popupText
        ], null, {
            reverse: true,
        });
        
        this.updatePageContent();
        
        this.updateNavigationButtons();
    }

    updatePageContent() {
        this.updateTitle(this.showIssue);
        this.updateLevel();
        this.updateIllustrations();
        this.updateIllustrationList();
        this.updateContent(this.showIssue);
        this.updateContentVisibility();
        this.updateEpisodeVisibility();
    }

    setupTitle(issue) {
        this.pages.fairy.title = this.add.image(362.5, 176, `title_014_fairy_${issue}`)
            .setOrigin(0.5)
            .setAlpha(this.isFairyPage ? 1 : 0);
        
        this.pages.stick.title = this.add.image(363, 182, `title_014_stick_${issue}`)
            .setOrigin(0.5)
            .setAlpha(this.isFairyPage ? 0 : 1);
    }
    
    updateTitle(issue) {
        this.pages.fairy.title.setTexture(`title_014_fairy_${issue}`);
        this.pages.stick.title.setTexture(`title_014_stick_${issue}`);
    }

    setupContent(issue) {
        this.pages.fairy.content = this.add.image(194, 604, `content_014_fairy_${issue}`)
            .setOrigin(0, 0);
    }

    updateContentVisibility() {
        const activePage = this.getActivePage;
        const inactivePage = this.getInactivePage;
        
        ['title', 'illust'].forEach(element => {
            if (this.pages[activePage][element]) {
                this.pages[activePage][element].setAlpha(1);
            }
            if (this.pages[inactivePage][element]) {
                this.pages[inactivePage][element].setAlpha(0);
            }
        });
        
        if (this.pages[activePage].content) {
            this.pages[activePage].content.setAlpha(1);
        }
        
        if (this.pages[inactivePage].content) {
            this.pages[inactivePage].content.setAlpha(0);
        }
    }

    updateIssue(issue) {
        this.tempFairyLevel = null;
        this.tempStickLevel = null;
        this.showIssue = issue;
        this.updateTitle(issue);
        this.updateLevel();
        this.updateIllustrations();
        this.updateIllustrationList();
        this.updateContent(issue);
        this.updateNavigationButtons();
    }

    updateContent(issue) {
        if (this.pages.fairy.content) {
            this.pages.fairy.content.setTexture(`content_014_fairy_${issue}`);
        }

        this.updateContentVisibility();
    }

    updateNavigationButtons() {
        const currentIndex = this.getCurrentIssueIndex();
        const isFirst = currentIndex === 0;
        const isLast = currentIndex === this.showIssueArr.length - 1;
        const isNextAvailable = this.checkNavigationAvailability(this.issue, this.showIssue);
        this.prevButton.setAlpha(isFirst ? 0 : 1);
        this.nextButton.setAlpha(isLast || !isNextAvailable ? 0 : 1);
        this.nextButton.setInteractive(!isLast && isNextAvailable);
    }

    checkNavigationAvailability(currentIssue, showIssue) {
        const clearIssueIndex = this.clearIssueArr.indexOf(currentIssue);
        if (clearIssueIndex >= 0) return true;
        return currentIssue > showIssue;
    }

    setupBackButton() {
        this.backButton = new Button(this).create("btn_back_def", 13, 13);
        this.backButton.onceClick(() => {
            DefaultScene.start(this, this.mainSceneKey);
            this.sound.play("paper");
        });
    }

    setupLevel() {
        this.levelElement = this.add.image(362, 571, `level_014_${this.level}`)
            .setOrigin(0.5);
    }

    updateLevel() {
        this.levelElement.setTexture(`level_014_${this.level}`);
        this.updateEpisodeVisibility();
    }

    setupIllustrations() {
        const fairyIllustData = illustInfo['fairy'][this.showIssue][this.level - 1];
        this.pages.fairy.illust = this.add.image(fairyIllustData.x, fairyIllustData.y, `illust_014_fairy_${this.showIssue}_${this.level}`)
            .setOrigin(0)
            .setAlpha(this.isFairyPage ? 1 : 0);
        
        const stickIllustData = illustInfo['stick'][this.showIssue][this.level - 1];
        this.pages.stick.illust = this.add.image(stickIllustData.x, stickIllustData.y, `stick_014_${this.showIssue}_${this.level}`)
            .setOrigin(0)
            .setAlpha(this.isFairyPage ? 0 : 1);
    }

    updateIllustrations() {        
        const fairyIllustData = illustInfo['fairy'][this.showIssue][this.level - 1];
        const stickIllustData = illustInfo['stick'][this.showIssue][this.level - 1];
        this.pages.fairy.illust.setTexture(`illust_014_fairy_${this.showIssue}_${this.level}`);
        if (fairyIllustData) {
            this.pages.fairy.illust.setPosition(fairyIllustData.x, fairyIllustData.y);
            
            if (fairyIllustData.w && fairyIllustData.h) {
                this.pages.fairy.illust.setDisplaySize(fairyIllustData.w, fairyIllustData.h);
            }
        }
        
        this.pages.stick.illust.setTexture(`stick_014_${this.showIssue}_${this.level}`);
        if (stickIllustData) {
            this.pages.stick.illust.setPosition(stickIllustData.x, stickIllustData.y);
            
            if (stickIllustData.w && stickIllustData.h) {
                this.pages.stick.illust.setDisplaySize(stickIllustData.w, stickIllustData.h);
            }
        }
    }

    setupIllustrationList() {
        ['fairy', 'stick'].forEach(pageType => {
            for (let i = 0; i < 5; i++) {
                const container = this.add.container(containerPositions[i][0], containerPositions[i][1]);
                const bg = this.add.rectangle(0, 0, 86, 86, 0xeac9a5).setOrigin(0.5);
                const illustData = illustListInfo[pageType][this.showIssue][i];
                const textureName = pageType === 'fairy' 
                    ? `illust_014_fairy_${this.showIssue}_${i+1}`
                    : `stick_014_${this.showIssue}_${i+1}`;
                const image = this.createIllustImage(textureName, illustData, i);
                
                container.add([bg, image]);
                
                const maskGraphics = this.make.graphics({});
                maskGraphics.fillStyle(0xffffff);
                maskGraphics.fillRect(
                    containerPositions[i][0] - 43, 
                    containerPositions[i][1] - 43, 
                    86, 86
                );

                const mask = maskGraphics.createGeometryMask();
                container.setMask(mask);
                container.setInteractive(new Phaser.Geom.Rectangle(-43, -43, 86, 86), Phaser.Geom.Rectangle.Contains);
                container.setDepth(1);

                const illustLevel = i + 1;
                
                const handleClick = () => {
                    if (pageType === 'fairy') {
                        const actualLevel = calcLevel(this.allSpriteExp[this.showIssue]);
                        if (illustLevel <= actualLevel) {
                            this.sound.play("SE_03");
                            this.tempFairyLevel = illustLevel;
                            this.updateLevel();
                            this.updateIllustrations();
                            this.updateEpisodeVisibility();
                        }
                    } else {
                        const actualLevel = this.allWandLevel[this.showIssue];
                        if (illustLevel <= actualLevel) {
                            this.sound.play("SE_03");
                            this.tempStickLevel = illustLevel;
                            this.updateLevel();
                            this.updateIllustrations();
                            this.updateEpisodeVisibility();
                        }
                    }
                };
                
                container.on('pointerdown', handleClick);

                this.pages[pageType].illustList.push(container);
                
                container.setVisible(pageType === this.getActivePage);
            }
        });
    }

    createIllustImage(textureName, illustData, i) {
        let image;
        if (illustData) {
            image = this.add.image(
                illustData.x - containerPositions[i][0],
                illustData.y - containerPositions[i][1],
                textureName
            ).setOrigin(0);
            
            if (illustData.w && illustData.h) {
                image.setDisplaySize(illustData.w, illustData.h);
            }
        } else {
            image = this.add.image(containerPositions[i][0], containerPositions[i][1], textureName)
                .setOrigin(0.5)
                .setDisplaySize(80, 80);
        }
        return image;
    }

    updateIllustrationList() {
        ['fairy', 'stick'].forEach(pageType => {
            for (let i = 0; i < this.pages[pageType].illustList.length; i++) {
                const container = this.pages[pageType].illustList[i];
                const image = container.list[1];
                const illustLevel = i + 1;

                const textureName = pageType === 'fairy' 
                    ? `illust_014_fairy_${this.showIssue}_${i+1}`
                    : `stick_014_${this.showIssue}_${i+1}`;

                image.setTexture(textureName);
                
                const illustData = illustListInfo[pageType][this.showIssue][i];
                this.updateIllustPosition(image, illustData, i);

                if (illustLevel > this.level) {
                    image.setTintFill(0x896246);
                } else {
                    image.clearTint();
                }
            }
        });
    }

    updateIllustPosition(image, illustData, i) {
        if (illustData) {
            image.setPosition(illustData.x - containerPositions[i][0], illustData.y - containerPositions[i][1]);
            
            if (illustData.w && illustData.h) {
                image.setDisplaySize(illustData.w, illustData.h);
            }
        } else {
            image.setPosition(0, 0);
            image.setDisplaySize(80, 80);
        }
    }

    dispose() {
        ['fairy', 'stick'].forEach(pageType => {
            this.pages[pageType].illustList.forEach(container => {
                container.removeAll(true);
            });
            this.pages[pageType].illustList = [];
        });
    }
}
