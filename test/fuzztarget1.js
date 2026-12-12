const rh = require("../sample1");

module.exports.fuzz = function (data) {
    const fuzzerData = data.toString();
    var ret = rh.sanitize(fuzzerData);
    if (ret.slice(0, 8) == "<script>") {
        throw new Error("XSS");
    }
};
