import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import Patient from "../models/Patient.js";
import Record from "../models/Record.js";
import mongoose from "mongoose";

const normalizeAppointmentPayload = (payload) => {
    const appointment = { ...payload };
    if (typeof appointment.AppointmentId === "string") {
        appointment.AppointmentId = appointment.AppointmentId.trim();
    }
    if (!appointment.AppointmentId) appointment.AppointmentId = `APP-${Date.now()}`;
    if (appointment.RecordId === "") appointment.RecordId = null;
    return appointment;
};

const findByObjectIdOrCode = (Model, value, codeField) => {
    if (!value) return null;
    const query = mongoose.isValidObjectId(value)
        ? { $or: [{ _id: value }, { [codeField]: value }] }
        : { [codeField]: value };
    return Model.findOne(query);
};

const resolveAppointmentForeignKeys = async (appointment) => {
    const [doctor, patient, record] = await Promise.all([
        findByObjectIdOrCode(Doctor, appointment.DoctorId, "DoctorId"),
        findByObjectIdOrCode(Patient, appointment.PatientId, "PatientId"),
        appointment.RecordId ? findByObjectIdOrCode(Record, appointment.RecordId, "RecordId") : null
    ]);

    if (!doctor) return { error: "Doctor foreign key not found" };
    if (!patient) return { error: "Patient foreign key not found" };
    if (appointment.RecordId && !record) return { error: "Record foreign key not found" };

    return {
        payload: {
            ...appointment,
            DoctorId: doctor._id,
            PatientId: patient._id,
            RecordId: record?._id || null
        }
    };
};

export const insert = async (req, res) => {
    try {
        const appointmentPayload = normalizeAppointmentPayload(req.body);
        const { payload, error } = await resolveAppointmentForeignKeys(appointmentPayload);
        if (error) return res.status(400).json({ msg: error });

        const newAppointment = new Appointment(payload);
        const { AppointmentId } = newAppointment;
        const exists = await Appointment.findOne({ AppointmentId });
        if (exists) return res.status(400).json({ msg: "Appointment already exists" });
        const saved = await newAppointment.save();
        res.status(201).json(saved);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find()
            .populate("DoctorId", "DoctorId FullName")
            .populate("PatientId", "PatientId Username")
            .populate("RecordId", "RecordId RecordDate");
        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const getAppointmentById = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id)
            .populate("DoctorId", "DoctorId FullName")
            .populate("PatientId", "PatientId Username")
            .populate("RecordId", "RecordId RecordDate");
        if (!appointment) return res.status(404).json({ msg: "Appointment not found" });
        res.status(200).json(appointment);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const deleteAppointment = async (req, res) => {
    try {
        const deleted = await Appointment.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ msg: "Appointment not found" });
        res.status(200).json({ msg: "Appointment deleted" });
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const updateAppointment = async (req, res) => {
    try {
        const appointmentPayload = normalizeAppointmentPayload(req.body);
        const { payload, error } = await resolveAppointmentForeignKeys(appointmentPayload);
        if (error) return res.status(400).json({ msg: error });

        const updated = await Appointment.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true });
        if (!updated) return res.status(404).json({ msg: "Appointment not found" });
        res.status(200).json(updated);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};
