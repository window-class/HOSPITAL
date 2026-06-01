import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function GetPatient() {
    const [patients, setPatients] = useState([]);

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const res = await axios.get("http://localhost:8080/api/getPatient");
                setPatients(res.data);
            } catch (error) {
                console.log("Failed to fetch patients", error);
            }
        };
        fetchPatients();
    }, []);

    const deletePatient = async (id) => {
        try {
            await axios.delete(`http://localhost:8080/api/deletePatient/${id}`);
            setPatients((prev) => prev.filter((patient) => patient._id !== id));
        } catch (error) {
            console.log("Failed to delete patient", error);
        }
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-emerald-100 p-4">
            <div className="w-full max-w-6xl bg-white shadow-2xl rounded-lg overflow-hidden border border-emerald-200">
                <div className="p-5 flex justify-between items-center bg-emerald-700 text-white border-b-4 border-lime-300">
                        <h1 className="text-2xl font-bold">Patient Records</h1>
                        <Link to="/AddPatient" className="bg-lime-300 text-emerald-950 px-4 py-2 rounded-md font-semibold hover:bg-lime-200">Add Patient</Link>
                    </div>
                    <div className="p-4 overflow-x-auto">
                        {patients.length === 0 ? (
                            <div className="py-8 text-center text-slate-600">No patients found. Add a patient to get started.</div>
                        ) : (
                            <table className="min-w-full table-auto overflow-hidden shadow-sm border border-emerald-100">
                                <thead className="bg-emerald-900 text-white uppercase text-xs tracking-wide">
                                    <tr>
                                        <th className="p-3 text-left">#</th>
                                        <th className="p-3 text-left">Patient Id (PK)</th>
                                        <th className="p-3 text-left">Username</th>
                                        <th className="p-3 text-left">Email</th>
                                        <th className="p-3 text-left">Phone</th>
                                        <th className="p-3 text-left">Gender</th>
                                        <th className="p-3 text-left">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white">
                                    {patients.map((patient, index) => (
                                        <tr key={patient._id} className="border-t border-emerald-100 odd:bg-emerald-50/70 hover:bg-lime-100">
                                            <td className="p-3 align-top">{index + 1}</td>
                                            <td className="p-3 align-top"><span className="rounded bg-emerald-700 px-2 py-1 text-xs font-bold text-white">{patient.PatientId}</span></td>
                                            <td className="p-3 align-top">{patient.Username}</td>
                                            <td className="p-3 align-top">{patient.Email}</td>
                                            <td className="p-3 align-top">{patient.PhoneNumber}</td>
                                            <td className="p-3 align-top">{patient.Gender}</td>
                                            <td className="p-3 align-top flex gap-2">
                                                <button onClick={() => deletePatient(patient._id)} className="px-3 py-1 bg-rose-600 text-white rounded hover:bg-rose-700">Delete</button>
                                                <Link to={`/UpdatePatient/${patient._id}`} className="px-3 py-1 bg-emerald-600 text-white rounded hover:bg-emerald-700">Edit</Link>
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

export default GetPatient;
