// External imports
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");

//Config
const app = express();
const PORT = process.env.PORT || 4200;
dotenv.config();

//Local imports
const routes = require("./src/routes/");
const { connectToDatabase } = require("./src/config/database");


app.use(cors());
app.use(bodyParser.json());

// Route
app.get("/", (req, res) => {
  res.status(200).json({
    status: true,
    message: "Server is running, and Healthy!",
    data: {},
  });
});


app.use("/api", routes);

connectToDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to start server:", err);
    process.exit(1);
  });
