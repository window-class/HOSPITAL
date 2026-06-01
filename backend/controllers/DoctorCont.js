import Doctor from "../models/Doctor.js";

export const insert = async (req, res) => {
    try {
        const newDoctor = new Doctor(req.body);
        const { DoctorId } = newDoctor;
        const exists = await Doctor.findOne({ DoctorId });
        if (exists) return res.status(400).json({ msg: "Doctor already exists" });
        const saved = await newDoctor.save();
        res.status(201).json(saved);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const getAllDoctors = async (req, res) => {
    try {
        const doctors = await Doctor.find();
        res.status(200).json(doctors);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const getDoctorById = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id);
        if (!doctor) return res.status(404).json({ msg: "Doctor not found" });
        res.status(200).json(doctor);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const deleteDoctor = async (req, res) => {
    try {
        const deleted = await Doctor.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ msg: "Doctor not found" });
        res.status(200).json({ msg: "Doctor deleted" });
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const updateDoctor = async (req, res) => {
    try {
        if (req.body.DoctorId) {
            const exists = await Doctor.findOne({
                DoctorId: req.body.DoctorId,
                _id: { $ne: req.params.id }
            });
            if (exists) return res.status(400).json({ msg: "Doctor already exists" });
        }

        const updated = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updated) return res.status(404).json({ msg: "Doctor not found" });
        res.status(200).json(updated);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};
