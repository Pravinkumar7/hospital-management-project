class AppointmentController {
  static async getAllAppointments(req, res) {
    res.status(200).json({
      status: true,
      message: "Appointments fetched successfully",
      data: [],
    });
  }

  static async createAppointment(req, res) {
    res.status(201).json({
      status: true,
      message: "Appointment created successfully",
      data: req.body,
    });
  }
}

module.exports = AppointmentController;