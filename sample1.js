var serialize = require("node-serialize");
var url = require("url");

function node(req, res) {
    var query = url.parse(req.url, true).query;
    var user = JSON.stringify(query);
    var obj = serialize.unserialize(user);
    var username = "";
    if (typeof obj.user !== "undefined") {
        username = obj.user;
    }
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("Boris Home Page - Welcome " + sanitize(username));
}

function sanitize(input) {
    var output = input.replace("<script", "");
    return output;
}

module.exports = { node, sanitize };
