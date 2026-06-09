const bcrypt = require("bcrypt");
const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;
class passwordUtils {
    static async passwordHash(password) {
        return await bcrypt.hash(password, saltRounds);
    }

    static async passwordCompare(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }
}

module.exports = { passwordUtils };