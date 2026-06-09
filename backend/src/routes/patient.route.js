const express = require("express");
const PatientController = require("../controllers/patient.controller");

const router = express.Router();

router.get("/", PatientController.getAllPatients);
router.post("/", PatientController.createPatient);

module.exports = router;