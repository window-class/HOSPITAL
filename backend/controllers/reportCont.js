import Appointment from "../models/Appointment.js";

export const report = async (req, res) => {
    try {
        const appointments = await Appointment.find()
            .populate("PatientId", "PatientId Username Email PhoneNumber Gender")
            .populate("DoctorId", "DoctorId FullName Specialization PhoneNumber Gender")
            .populate("RecordId", "RecordId RecordDate Notes")
            .sort({ AppointmentDate: 1 });

        const finalReport = appointments.map((appointment) => ({
            AppointmentId: appointment.AppointmentId,
            AppointmentDate: appointment.AppointmentDate,
            Status: appointment.Status,
            PatientId: appointment.PatientId?.PatientId || "",
            PatientName: appointment.PatientId?.Username || "",
            PatientEmail: appointment.PatientId?.Email || "",
            PatientPhone: appointment.PatientId?.PhoneNumber || "",
            DoctorId: appointment.DoctorId?.DoctorId || "",
            DoctorName: appointment.DoctorId?.FullName || "",
            Specialization: appointment.DoctorId?.Specialization || "",
            RecordId: appointment.RecordId?.RecordId || "No record",
            RecordDate: appointment.RecordId?.RecordDate || "",
            Notes: appointment.RecordId?.Notes || ""
        }));

        res.status(200).json(finalReport);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}
