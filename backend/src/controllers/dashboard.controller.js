class DashboardController {
  static async getStats(req, res) {
    res.status(200).json({
      status: true,
      data: {
        totalDoctors: 0,
        totalPatients: 0,
        totalAppointments: 0,
      },
    });
  }
}

module.exports = DashboardController;