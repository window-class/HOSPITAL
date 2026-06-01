import Patient from "../models/Patient.js";

export const insert = async (req, res) => {
    try {
        const newPatient = new Patient(req.body);
        const { PatientId, Email } = newPatient;
        const exists = await Patient.findOne({ $or: [{ PatientId }, { Email }] });
        if (exists) return res.status(400).json({ msg: "Patient already exists" });
        const saved = await newPatient.save();
        res.status(201).json(saved);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const getAllPatients = async (req, res) => {
    try {
        const patients = await Patient.find();
        res.status(200).json(patients);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const getPatientById = async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);
        if (!patient) return res.status(404).json({ msg: "Patient not found" });
        res.status(200).json(patient);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const deletePatient = async (req, res) => {
    try {
        const deleted = await Patient.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ msg: "Patient not found" });
        res.status(200).json({ msg: "Patient deleted" });
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const updatePatient = async (req, res) => {
    try {
        const duplicateFilters = [];
        if (req.body.PatientId) duplicateFilters.push({ PatientId: req.body.PatientId });
        if (req.body.Email) duplicateFilters.push({ Email: req.body.Email });

        if (duplicateFilters.length > 0) {
            const exists = await Patient.findOne({
                _id: { $ne: req.params.id },
                $or: duplicateFilters
            });
            if (exists) return res.status(400).json({ msg: "Patient already exists" });
        }

        const updated = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updated) return res.status(404).json({ msg: "Patient not found" });
        res.status(200).json(updated);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};
