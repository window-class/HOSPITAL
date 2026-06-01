import mongoose from "mongoose";

const recordSchema = new mongoose.Schema({
    RecordId: { type: String, unique: true, required: true },
    DoctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    PatientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
    RecordDate: { type: String, required: true },
    Notes: { type: String }
});

const Record = mongoose.model("Record", recordSchema);
export default Record;
