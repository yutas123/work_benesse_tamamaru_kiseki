export function calcWeekGoalAccess(thisMonthTotalAccess, lastWeekTotalAccess) {
    // console.log("[calcWeekGoalAccess]: thisMonthTotalAccess", thisMonthTotalAccess);
    // console.log("[calcWeekGoalAccess]: lastWeekTotalAccess", lastWeekTotalAccess);
    if(thisMonthTotalAccess !== 0) {
        return thisMonthTotalAccess;
    }
    let goal = 0;
    if(lastWeekTotalAccess >= 0 && lastWeekTotalAccess <= 2) {
        goal = 3;
    }else if(lastWeekTotalAccess >= 3 && lastWeekTotalAccess <= 6) {
        goal = lastWeekTotalAccess + 1;
    }else if(lastWeekTotalAccess === 7) {
        goal = 7;
    }
    return goal;
}