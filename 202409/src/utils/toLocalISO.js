/**
 * Converts a date to a local ISO
 * @param {Date} date
 * @returns {Date}
 */
export function toLocalISO(date) {
    const localDate = new Date(date - date.getTimezoneOffset() * 60000); //offset in milliseconds. Credit https://stackoverflow.com/questions/10830357/javascript-toisostring-ignores-timezone-offset

    return localDate;
}
