
const userService = require("../services/user.service");

class AuthController {
  static async login(req, res) {
    const { username, password } = req.body;
    // For demonstration purposes, we will use hardcoded credentials.
    const user = await userService.authenticate(username, password);
    console.log("Authentication result:", user);
    if (user.isValid) {
      res.status(200).json({
        status: true,
        message: "Login successful!",
        data: {
            username: user.username,
            email: user.email,
            token:user.token
        },
      });
    } else {
      res.status(401).json({
        status: false,
        message: "Invalid username or password.",
      });
    }
  }

  static async register(req, res) {
    const { username, email, password } = req.body;
    try {
      const newUser = await userService.register(username, email, password);
      res.status(201).json({
        status: true,
        message: "Registration successful!",
        data: {
          username: newUser.username,
          email: newUser.email,
        },
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({
        status: false,
        message: "An error occurred during registration.",
      });
    } 

  };
}
module.exports = AuthController;
