import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function AddAppointment() {
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("");
  const navigate = useNavigate();
  const generateAppointmentId = () => `APP-${Date.now()}`;
  const [appointment, setAppointment] = useState({
    AppointmentId: generateAppointmentId(),
    PatientId: "",
    DoctorId: "",
    RecordId: "",
    AppointmentDate: "",
    Status: "Scheduled"
  });
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/getPatient");
        setPatients(res.data);
      } catch (error) {
        console.log("Failed to fetch patients", error);
      }
    };
    const fetchDoctors = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/getDoctor");
        setDoctors(res.data);
      } catch (error) {
        console.log("Failed to fetch doctors", error);
      }
    };
    const fetchRecords = async (patientId = null) => {
      try {
        const url = patientId ? `http://localhost:8080/api/getRecord?patientId=${patientId}` : `http://localhost:8080/api/getRecord`;
        const res = await axios.get(url);
        setRecords(res.data);
      } catch (error) {
        console.log("Failed to fetch records", error);
      }
    };
    fetchPatients();
    fetchDoctors();
    // initially no patient selected -> empty records
    setRecords([]);
  }, []);

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setMsg("");
    setAppointment({ ...appointment, [name]: value });
    // when patient changes, fetch records for that patient
    if (name === 'PatientId') {
      if (value) {
        axios.get(`http://localhost:8080/api/getRecord?patientId=${value}`)
          .then(res => setRecords(res.data))
          .catch(err => { console.log('Failed to fetch records for patient', err); setRecords([]); });
      } else {
        setRecords([]);
      }
      // clear selected RecordId when patient changes
      setAppointment(prev => ({ ...prev, RecordId: '' }));
    }
  };

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      const appointmentPayload = { ...appointment };
      if (!appointmentPayload.RecordId) {
        delete appointmentPayload.RecordId;
      }

      await axios.post("http://localhost:8080/api/addAppointment", appointmentPayload);
      setMsg("Appointment saved, redirecting to list...");
      setMsgType("well");
      setTimeout(() => navigate("/GetAppointment"), 2000);
    } catch (error) {
      const errorMessage = error.response?.data?.msg || error.response?.data?.errMsg || error.message;
      setMsg(`Failed to save appointment: ${errorMessage}`);
      setMsgType("not");
    }
  };

  return (
    <div className="min-h-screen bg-blue-400 flex justify-center items-center p-4">
      <div className="w-full max-w-2xl bg-gray-50 p-6 shadow-lg rounded-lg">
        <h1 className="text-2xl font-bold mb-4">Add New Appointment</h1>
        <div className={`w-full p-2 mb-4 text-center ${msgType === 'well' ? 'text-green-500' : 'text-red-500'}`}>{msg}</div>
        <form onSubmit={submitForm}>
          <label className="block mt-2 font-medium">Appointment Id (Primary Key)</label>
          <input type="text" name="AppointmentId" value={appointment.AppointmentId} onChange={inputHandler} className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" required />

          <label className="block mt-4 font-medium">Patient Id (Foreign Key)</label>
          <select name="PatientId" value={appointment.PatientId} onChange={inputHandler} className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" required>
            <option value="">Select patient</option>
            {patients.map((patient) => (
              <option key={patient._id} value={patient._id}>{patient.PatientId} - {patient.Username}</option>
            ))}
          </select>

          <label className="block mt-4 font-medium">Doctor Id (Foreign Key)</label>
          <select name="DoctorId" value={appointment.DoctorId} onChange={inputHandler} className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" required>
            <option value="">Select doctor</option>
            {doctors.map((doctor) => (
              <option key={doctor._id} value={doctor._id}>{doctor.DoctorId} - {doctor.FullName}</option>
            ))}
          </select>

          <label className="block mt-4 font-medium">Record Id (Foreign Key) <span className="text-sm font-normal text-slate-500">(optional)</span></label>
          <select name="RecordId" value={appointment.RecordId} onChange={inputHandler} className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" disabled={!appointment.PatientId || records.length === 0}>
            <option value="">{appointment.PatientId ? (records.length > 0 ? 'Select record' : 'No records available') : 'Select patient first'}</option>
            {records.map((record) => (
              <option key={record._id} value={record._id}>{record.RecordId} - {record.RecordDate}</option>
            ))}
          </select>
          {appointment.PatientId && records.length === 0 && (
            <p className="mt-2 text-sm text-slate-500">This patient has no medical records yet, so record selection is optional.</p>
          )}

          <label className="block mt-4 font-medium">Appointment Date</label>
          <input type="date" name="AppointmentDate" value={appointment.AppointmentDate} onChange={inputHandler} className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" required />

          <input type="hidden" name="Status" value={appointment.Status} />

          <div className="mt-6 flex gap-3">
            <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700">Save Appointment</button>
            <Link to="/GetAppointment" className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-700">View Appointments</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddAppointment;
