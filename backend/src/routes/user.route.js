const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const router = express.Router();

router.get("/", authMiddleware,(req, res) => {
 
  
  res.status(200).json({
    status: true,
    message: "Connected to backend API..1",
    // user: req.user,
  });
});

module.exports = router;