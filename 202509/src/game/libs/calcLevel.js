import { spriteExp } from "@/game/libs/store";

function calcLevel(thisMonthSpriteExp) {
    // console.log("calcLevel", thisMonthSpriteExp);
    if (thisMonthSpriteExp >= spriteExp[4]) {
        return 5;
    } else if (thisMonthSpriteExp >= spriteExp[3]) {
        return 4;
    } else if (thisMonthSpriteExp >= spriteExp[2]) {
        return 3;
    } else if (thisMonthSpriteExp >= spriteExp[1]) {
        return 2;
    } else {
        return 1;
    }
}

function getExperienceForLevel(level) {
    switch(level) {
        case 1:
            return spriteExp[1];
        case 2:
            return spriteExp[2];
        case 3:
            return spriteExp[3];
        case 4:
            return spriteExp[4];
        default:
            return spriteExp[0];
    }
}

const type = (issue, showIssue) => {
    console.log("[type]: issue", issue, "showIssue", showIssue);
    if(issue !== 1 && issue !== 2)  {
        console.log("[type]: issue is not 1 or 2", issue, showIssue);
        return -1;
    }else {
        if(showIssue === 9 || showIssue === 11) {
            return 1;
        } else if(showIssue === 10 || showIssue === 12) {
            return 2;
        }
        console.log("[type]: issue is 1 or 2", issue, showIssue);
        return -1;
    }
}

function getBossInfo(issue, showIssue, exp) {
    const bossType = type(issue, showIssue);
    const maxHp = spriteExp[4] - spriteExp[3];
    const hp = maxHp - (exp - spriteExp[3]);

    console.log("[getBossInfo]: issue", issue);
    console.log("[getBossInfo]: showIssue", showIssue);
    console.log("[getBossInfo]: exp", exp);
    console.log("[getBossInfo]: type", bossType);
    console.log("[getBossInfo]: hp", hp);
    console.log("[getBossInfo]: maxHp", maxHp);

    return {
        type: bossType,
        hp: hp,
        maxHp: maxHp
    };
}

function calcToLevel(time) {
    // console.log("calcToLevel", time);
    if (time < 2) {
        return 2 - time;
    } else if (time < 5) {
        return 5 - time;
    } else if (time < 9) {
        return 9 - time;
    } else if (time < 13) {
        return 13 - time;
    } else if (time < 17) {
        return 17 - time;
    } else if (time < 21) {
        return 21 - time;
    } else {
        return 0;
    }
}

function getMonthFromStage(thisStage) {
    if (thisStage === 1) {
        return 9;
    } else if (thisStage === 2) {
        return 10;
    } else if (thisStage === 3) {
        return 11;
    } else if (thisStage === 4) {
        return 12;
    } else if (thisStage === 5) {
        return 1;
    } else if (thisStage === 6) {
        return 2;
    } else {
        return 2;
    }
}

export { calcLevel, getExperienceForLevel, calcToLevel, getBossInfo, type, getMonthFromStage };
