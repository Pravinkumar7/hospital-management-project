const express = require("express");
const AppointmentController = require("../controllers/appointment.controller");

const router = express.Router();

router.get("/", AppointmentController.getAllAppointments);
router.post("/", AppointmentController.createAppointment);

module.exports = router;