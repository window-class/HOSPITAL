import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function GetAppointment() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/getAppointment");
        setAppointments(res.data);
      } catch (error) {
        console.log("Failed to fetch appointments", error);
      }
    };
    fetchAppointments();
  }, []);

  const deleteAppointment = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/deleteAppointment/${id}`);
      setAppointments((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      console.log("Failed to delete appointment", error);
    }
  };

    return (
    <div className="min-h-screen flex justify-center items-center bg-fuchsia-100 p-4">
      <div className="w-full max-w-6xl bg-white shadow-2xl rounded-lg overflow-hidden border border-fuchsia-200">
        <div className="p-5 flex flex-col md:flex-row md:justify-between md:items-center bg-indigo-800 text-white border-b-4 border-fuchsia-300">
          <h1 className="text-2xl font-bold">Appointments</h1>
          <Link to="/AddAppointment" className="mt-3 md:mt-0 bg-fuchsia-300 text-indigo-950 px-4 py-2 rounded-md font-semibold hover:bg-fuchsia-200">Add Appointment</Link>
        </div>
        <div className="p-4 overflow-x-auto">
          {appointments.length === 0 ? (
            <div className="py-8 text-center text-slate-600">No appointments yet. Use "Add Appointment" to create one.</div>
          ) : (
            <table className="min-w-full table-auto overflow-hidden shadow-sm border border-fuchsia-100">
              <thead className="bg-indigo-950 text-white uppercase text-xs tracking-wide">
                <tr>
                  <th className="p-3 text-left">#</th>
                  <th className="p-3 text-left">Appointment Id (PK)</th>
                  <th className="p-3 text-left">Patient Id (FK)</th>
                  <th className="p-3 text-left">Doctor Id (FK)</th>
                  <th className="p-3 text-left">Record Id (FK)</th>
                  <th className="p-3 text-left">Date</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {appointments.map((appointment, index) => (
                  <tr key={appointment._id} className="border-t border-fuchsia-100 odd:bg-fuchsia-50/70 hover:bg-indigo-100">
                    <td className="p-3 align-top">{index + 1}</td>
                    <td className="p-3 align-top"><span className="rounded bg-indigo-700 px-2 py-1 text-xs font-bold text-white">{appointment.AppointmentId}</span></td>
                    <td className="p-3 align-top"><span className="rounded border border-fuchsia-300 bg-fuchsia-100 px-2 py-1 text-xs font-semibold text-fuchsia-900">{appointment.PatientId?.PatientId ?? appointment.PatientId}</span></td>
                    <td className="p-3 align-top"><span className="rounded border border-indigo-300 bg-indigo-100 px-2 py-1 text-xs font-semibold text-indigo-900">{appointment.DoctorId?.DoctorId ?? appointment.DoctorId}</span></td>
                    <td className="p-3 align-top"><span className="rounded border border-slate-300 bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">{appointment.RecordId?.RecordId ?? appointment.RecordId ?? "No record"}</span></td>
                    <td className="p-3 align-top">{appointment.AppointmentDate}</td>
                    <td className="p-3 align-top">{appointment.Status}</td>
                    <td className="p-3 align-top flex gap-2">
                      <button onClick={() => deleteAppointment(appointment._id)} className="px-3 py-1 bg-rose-600 text-white rounded hover:bg-rose-700">Delete</button>
                      <Link to={`/UpdateAppointment/${appointment._id}`} className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700">Edit</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <div className="p-4">
          <Link to="/" className="text-slate-600 hover:underline">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}

export default GetAppointment;
