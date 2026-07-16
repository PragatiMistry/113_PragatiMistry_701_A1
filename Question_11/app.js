const password = require("./passwordcheck/index");

console.log(password.checkPassword("abc"));
console.log(password.checkPassword("abcdefghi"));
console.log(password.checkPassword("Abcdefgh"));
console.log(password.checkPassword("Abcd1234"));
console.log(password.checkPassword("Abcd1234@"));