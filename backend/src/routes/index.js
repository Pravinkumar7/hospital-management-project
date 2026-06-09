const express = require("express");
const AuthRoute = require("./auth.route");
const UserRoute = require("./user.route");
const DocterRoute = require("./docter.route");
const PatientRoute = require("./patient.route");
const AppointmentRoute = require("./appointment.route");
const DashboardRoute = require("./dashboard.route")


const router = express.Router();

router.use((req, res, next) => {
  console.log(`Received ${req.method} request for ${req.url}`);
  next();
});


router.use("/auth", AuthRoute);
router.use("/users", UserRoute);
router.use("/docters", DocterRoute);
router.use("/patients", PatientRoute);
router.use("/appointments", AppointmentRoute);
router.use("/dashboard", DashboardRoute);

module.exports = router;