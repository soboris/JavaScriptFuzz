const sqlUtil = require("../sample2");
const sqlParser = require("sqlite-parser");

module.exports.fuzz = function (data) {
    const fuzzerData = data.toString();

    try {
        const query1 = sqlUtil.getUser(fuzzerData);
        const query2 = sqlUtil.getEmail(fuzzerData);

        var ast1 = sqlParser(query1);
        var ast2 = sqlParser(query2);
    } catch (error) {
        throw new Error(
            "SQL Injection: Broken SQL query casued by SQL control characters",
        );
    }
};
