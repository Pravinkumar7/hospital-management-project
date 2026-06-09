class PatientController {
  static async getAllPatients(req, res) {
    res.status(200).json({
      status: true,
      message: "Patients fetched successfully",
      data: [],
    });
  }

  static async createPatient(req, res) {
    res.status(201).json({
      status: true,
      message: "Patient created successfully",
      data: req.body,
    });
  }
}

module.exports = PatientController;