const jwt = require("jsonwebtoken");

const {User} = require("../models/");
const { passwordUtils } = require("../utils/passwordUtils");

class userService {
    static async authenticate(username, password) {
       
        const userData = await User.findOne({ email: username }).select("+password").exec();
        if (!userData) {
            return {
                isValid: false
            };
        }

         const isPasswordValid = await passwordUtils.passwordCompare(password, userData.password);
         console.log("Password comparison result:", isPasswordValid);
         if (!isPasswordValid) {
            return {
                isValid: false
            };
         }

         return {
            isValid: true,
            username: userData.name,
            email: userData.email,
            token: jwt.sign({ email: userData.email }, process.env.JWT_SECRET, { expiresIn: "1h" })
         };
    }
}

module.exports = userService;