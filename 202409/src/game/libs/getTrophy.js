function getTrophy(thisMonthTotalAccess) {
    // console.log("[getTrophy] thisMonthTotalAccess:", thisMonthTotalAccess);
    if (thisMonthTotalAccess >= 15) {
        return "03";
    } else if (thisMonthTotalAccess === 7) {
        return "02";
    } else if (thisMonthTotalAccess === 3) {
        return "01";
    } else {
        return "";
    }
}

function getTrophyForPanel(thisMonthTotalAccess) {
    if (thisMonthTotalAccess >= 15) {
        return "03";
    } else if (thisMonthTotalAccess >= 7) {
        return "02";
    } else if (thisMonthTotalAccess >= 3) {
        return "01";
    } else {
        return "";
    }
}

export { getTrophy, getTrophyForPanel };
