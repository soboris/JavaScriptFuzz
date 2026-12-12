const deserialUtil = require("../sample3");
const acorn = require("acorn");

module.exports.fuzz = function (data) {
    const fuzzerData = data.toString();
    const fuzzerDataKey = fuzzerData.slice(0, fuzzerData.length / 2);
    const fuzzerDataVal = fuzzerData.slice(fuzzerData.length / 2);

    try {
        var obj1 = deserialUtil.processUserData(
            JSON.parse('{"' + fuzzerDataKey + '":"' + fuzzerDataVal + '"}'),
        );

        var obj2 = deserialUtil.safeProcessUserData(
            JSON.parse('{"' + fuzzerDataKey + '":"' + fuzzerDataVal + '"}'),
        );

        Object.values(obj1).forEach((value) => {
            if (value && value.length > 20) {
                acorn.parse(value, { ecmaVersion: 2020 });
                throw new Error(
                    "Deserialization Attack: Potential JavaScript code found",
                );
            }
        });

        Object.values(obj2).forEach((value) => {
            if (value && value.length > 20) {
                acorn.parse(value, { ecmaVersion: 2020 });
                throw new Error(
                    "Deserialization Attack: Potential JavaScript code found",
                );
            }
        });
    } catch (error) {
        if (error.message.includes("Deserialization Attack")) {
            throw error;
        }
        if (error.message.includes("Unexpected")) {
            throw new Error(
                "Deserialization Attack: Malformed serialized data",
            );
        }
        if (error.name == "SyntaxError") {
            return;
        }
    }
};
