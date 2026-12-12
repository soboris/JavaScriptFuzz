function getUser(userId) {
    var query = "SELECT * FROM users WHERE id = '" + userId + "'";

    return query;
}

function getEmail(userId) {
    var sanitizedUserId = sanitize(userId);
    var query = "SELECT email FROM users WHERE id = '" + sanitizedUserId + "'";

    return query;
}

function sanitize(input) {
    return input.replace(/'/, "''");
}

module.exports = { getUser, getEmail };
