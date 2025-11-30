function calcLevel(thisMonthTotalAccess) {
    // console.log("calcLevel", thisMonthTotalAccess);
    if (thisMonthTotalAccess >= 21) {
        return "07";
    } else if (thisMonthTotalAccess >= 17) {
        return "06";
    } else if (thisMonthTotalAccess >= 13) {
        return "05";
    } else if (thisMonthTotalAccess >= 9) {
        return "04";
    } else if (thisMonthTotalAccess >= 5) {
        return "03";
    } else if (thisMonthTotalAccess >= 2) {
        return "02";
    } else {
        return "01";
    }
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

export { calcLevel, calcToLevel };
