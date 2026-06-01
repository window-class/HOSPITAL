import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
    DoctorId: { type: String, unique: true, required: true },
    FullName: { type: String, required: true },
    Gender: { type: String, required: true },
    Specialization: { type: String, required: true },
    PhoneNumber: { type: String, required: true }
});

const Doctor = mongoose.model("Doctor", doctorSchema);
export default Doctor;
