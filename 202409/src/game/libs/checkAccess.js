export function checkAccess(thisMonthTotalAccess) {
    if (thisMonthTotalAccess >= 15) {
        return null;
    } else if (thisMonthTotalAccess >= 7) {
        return 15 - thisMonthTotalAccess;
    } else if (thisMonthTotalAccess >= 3) {
        return 7 - thisMonthTotalAccess;
    } else {
        return 3 - thisMonthTotalAccess;
    }
}
