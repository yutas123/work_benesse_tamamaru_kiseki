function selectSprite(currentIssue) {
    if (currentIssue === 9) {
        return "h";
    } else if (currentIssue === 10) {
        return "m";
    } else if (currentIssue === 11) {
        return "w";
    } else if (currentIssue === 12) {
        return "s";
    }
}

export { selectSprite }
