class DoctorController {
  static async getAllDoctors(req, res) {
    res.status(200).json({
      status: true,
      message: "Doctors fetched successfully",
      data: [],
    });
  }

  static async createDoctor(req, res) {
    res.status(201).json({
      status: true,
      message: "Doctor created successfully",
      data: req.body,
    });
  }
}

module.exports = DoctorController;