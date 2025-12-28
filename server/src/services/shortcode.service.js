const snowflake = require("../utils/snowflake");
const encodeBase62 = require("../utils/base62");

const snwFlk = new snowflake(1);

class ShortcodeService {
  generate() {
    const id = snwFlk.nextId();
    // console.log("Snowflake ID:", id, typeof id);
    // return encodeBase62(id);
    const code = encodeBase62(id);
    // console.log("Base62 Encoded:", code, typeof code);

    return code;
  }
}

module.exports = new ShortcodeService();
