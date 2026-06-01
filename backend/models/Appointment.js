import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
    AppointmentId: { type: String, unique: true, required: true },
    PatientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
    DoctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    RecordId: { type: mongoose.Schema.Types.ObjectId, ref: "Record", required: false },
    AppointmentDate: { type: String, required: true },
    Status: { type: String, default: "Scheduled" }
});
    
const Appointment = mongoose.model("Appointment", appointmentSchema);
export default Appointment;
