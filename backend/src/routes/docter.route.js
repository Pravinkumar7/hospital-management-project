const express = require("express");
const DoctorController = require("../controllers/docter.controller");

const router = express.Router();

router.get("/", DoctorController.getAllDoctors);
router.post("/", DoctorController.createDoctor);

module.exports = router;