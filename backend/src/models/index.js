const UserModel = require("./user.model.js");
const DocterModule = require("./doctor.module.js");
const PatientModule = require("./patient.module.js");
const AppointmentModule = require("./appointment.module.js");


module.exports = {
    User: UserModel,
    Docter:DocterModule,
    Patient: PatientModule,
    Appointment: AppointmentModule,
};