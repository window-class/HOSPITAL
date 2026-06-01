import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
    PatientId: { type: String, unique: true, required: true },
    Username: { type: String, required: true },
    Email: { type: String, unique: true, required: true },
    Password: { type: String, required: true },
    Gender: { type: String, required: true },
    PhoneNumber: { type: String, required: true }
});

const Patient = mongoose.model("Patient", patientSchema);
export default Patient;
