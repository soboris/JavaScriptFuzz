const rh = require("./sample1");
const sqlUtil = require("./sample2");
const deserialUtil = require("./sample3");

var input = "<script>alert(666)</script>";
console.log(rh.sanitize(input));

const query1 = sqlUtil.getUser("1111");
console.log(query1);
const query2 = sqlUtil.getEmail("2222'");
console.log(query2);

var obj1 = deserialUtil.processUserData({
    name: "foo",
    group: "admin",
});
console.log(JSON.stringify(obj1));
var obj2 = deserialUtil.safeProcessUserData({
    name: "bar",
    group: "guest",
});
console.log(JSON.stringify(obj2));
