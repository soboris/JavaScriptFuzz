var serialize = require("node-serialize");

function processUserData(serializedData) {
    try {
        var userData = serialize.unserialize(serializedData);

        if (userData && typeof userData === "object") {
            console.log("Processing user data:", JSON.stringify(userData));
            return userData;
        }

        return null;
    } catch (error) {
        throw error;
    }
}

function safeProcessUserData(serializedData) {
    try {
        if (!serializedData || typeof serializedData !== "object") {
            throw new Error("Invalid input");
        }

        if (
            JSON.stringify(serializedData).includes("eval(") ||
            JSON.stringify(serializedData).includes("require(")
        ) {
            throw new Error("Potentially dangerous content detected");
        }

        var userData = serialize.unserialize(serializedData);
        console.log("Processing user data:", JSON.stringify(userData));
        return userData;
    } catch (error) {
        throw error;
    }
}

module.exports = { processUserData, safeProcessUserData };
