import Record from "../models/Record.js";
import Doctor from "../models/Doctor.js";
import Patient from "../models/Patient.js";
import mongoose from "mongoose";

const validateRecordForeignKeys = async ({ DoctorId, PatientId }) => {
    if (DoctorId && !mongoose.isValidObjectId(DoctorId)) return "Invalid Doctor foreign key";
    if (PatientId && !mongoose.isValidObjectId(PatientId)) return "Invalid Patient foreign key";

    const [doctor, patient] = await Promise.all([
        DoctorId ? Doctor.exists({ _id: DoctorId }) : null,
        PatientId ? Patient.exists({ _id: PatientId }) : null
    ]);

    if (DoctorId && !doctor) return "Doctor foreign key not found";
    if (PatientId && !patient) return "Patient foreign key not found";
    return null;
};

export const insert = async (req, res) => {
    try {
        const foreignKeyError = await validateRecordForeignKeys(req.body);
        if (foreignKeyError) return res.status(400).json({ msg: foreignKeyError });

        const newRecord = new Record(req.body);
        const { RecordId } = newRecord;
        const exists = await Record.findOne({ RecordId });
        if (exists) return res.status(400).json({ msg: "Record already exists" });
        const saved = await newRecord.save();
        res.status(201).json(saved);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const getAllRecords = async (req, res) => {
    try {
        const { patientId } = req.query;
        const filter = {};
        if (patientId) filter.PatientId = patientId;
        const records = await Record.find(filter).populate("DoctorId", "DoctorId FullName").populate("PatientId", "PatientId Username");
        res.status(200).json(records);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const getRecordById = async (req, res) => {
    try {
        const record = await Record.findById(req.params.id).populate("DoctorId", "DoctorId FullName").populate("PatientId", "PatientId Username");
        if (!record) return res.status(404).json({ msg: "Record not found" });
        res.status(200).json(record);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const deleteRecord = async (req, res) => {
    try {
        const deleted = await Record.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ msg: "Record not found" });
        res.status(200).json({ msg: "Record deleted" });
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const updateRecord = async (req, res) => {
    try {
        const foreignKeyError = await validateRecordForeignKeys(req.body);
        if (foreignKeyError) return res.status(400).json({ msg: foreignKeyError });

        const updated = await Record.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updated) return res.status(404).json({ msg: "Record not found" });
        res.status(200).json(updated);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};
