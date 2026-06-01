import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";

function UpdateRecord() {
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();
  const [record, setRecord] = useState({
    RecordId: "",
    DoctorId: "",
    PatientId: "",
    RecordDate: "",
    Notes: ""
  });
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:8080/api/getRecordById/${id}`)
      .then((res) => {
        setRecord({
          RecordId: res.data.RecordId || "",
          DoctorId: res.data.DoctorId?._id || res.data.DoctorId || "",
          PatientId: res.data.PatientId?._id || res.data.PatientId || "",
          RecordDate: res.data.RecordDate || "",
          Notes: res.data.Notes || ""
        });
      })
      .catch((error) => console.log("Failed to fetch record", error));

    const fetchDoctors = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/getDoctor");
        setDoctors(res.data);
      } catch (error) {
        console.log("Failed to fetch doctors", error);
      }
    };
    const fetchPatients = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/getPatient");
        setPatients(res.data);
      } catch (error) {
        console.log("Failed to fetch patients", error);
      }
    };
    fetchDoctors();
    fetchPatients();
  }, [id]);

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setRecord({ ...record, [name]: value });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8080/api/updateRecord/${id}`, record);
      setMsg("Record updated, redirecting to list...");
      setMsgType("well");
      setTimeout(() => navigate("/GetRecord"), 2000);
    } catch (error) {
      setMsg(`Failed to update record: ${error.message}`);
      setMsgType("not");
    }
  };

  return (
    <div className="min-h-screen bg-blue-400 flex justify-center items-center p-4">
      <div className="w-full max-w-2xl bg-gray-50 p-6 shadow-lg rounded-lg">
        <h1 className="text-2xl font-bold mb-4">Update Medical Record</h1>
        <div className={`w-full p-2 mb-4 text-center ${msgType === 'well' ? 'text-green-500' : 'text-red-500'}`}>{msg}</div>
        <form onSubmit={submitForm}>
          <label className="block mt-2 font-medium">Record Id (Primary Key)</label>
          <input type="text" name="RecordId" value={record.RecordId} onChange={inputHandler} className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" required />

          <label className="block mt-4 font-medium">Doctor Id (Foreign Key)</label>
          <select name="DoctorId" value={record.DoctorId} onChange={inputHandler} className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" required>
            <option value="">Select doctor</option>
            {doctors.map((doctor) => (
              <option key={doctor._id} value={doctor._id}>{doctor.DoctorId} - {doctor.FullName}</option>
            ))}
          </select>

          <label className="block mt-4 font-medium">Patient Id (Foreign Key)</label>
          <select name="PatientId" value={record.PatientId} onChange={inputHandler} className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" required>
            <option value="">Select patient</option>
            {patients.map((patient) => (
              <option key={patient._id} value={patient._id}>{patient.PatientId} - {patient.Username}</option>
            ))}
          </select>

          <label className="block mt-4 font-medium">Date</label>
          <input type="date" name="RecordDate" value={record.RecordDate} onChange={inputHandler} className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" required />

          <label className="block mt-4 font-medium">Notes</label>
          <textarea name="Notes" value={record.Notes} onChange={inputHandler} rows="4" className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" />

          <div className="mt-6 flex gap-3">
            <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700">Update Record</button>
            <Link to="/GetRecord" className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-700">Back to Records</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateRecord;
