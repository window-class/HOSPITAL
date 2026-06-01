import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function GetDoctor() {
    const [doctors, setDoctors] = useState([]);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await axios.get("http://localhost:8080/api/getDoctor");
                setDoctors(res.data);
            } catch (error) {
                console.log("Failed to fetch doctors", error);
            }
        };
        fetchDoctors();
    }, []);

    const deleteDoctor = async (id) => {
        try {
            await axios.delete(`http://localhost:8080/api/deleteDoctor/${id}`);
            setDoctors((prev) => prev.filter((doctor) => doctor._id !== id));
        } catch (error) {
            console.log("Failed to delete doctor", error);
        }
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-sky-100 p-4">
            <div className="w-full max-w-6xl bg-white shadow-2xl rounded-lg overflow-hidden border border-sky-200">
                    <div className="p-5 flex justify-between items-center bg-sky-700 text-white border-b-4 border-cyan-300">
                        <h1 className="text-2xl font-bold">Doctor Records</h1>
                        <Link to="/AddDoctor" className="bg-cyan-300 text-sky-950 px-4 py-2 rounded-md font-semibold hover:bg-cyan-200">Add Doctor</Link>
                    </div>
                    <div className="p-4 overflow-x-auto">
                        {doctors.length === 0 ? (
                            <div className="py-8 text-center text-slate-600">No doctors found. Add new records using "Add Doctor".</div>
                        ) : (
                            <table className="min-w-full table-auto overflow-hidden shadow-sm border border-sky-100">
                                <thead className="bg-sky-900 text-white uppercase text-xs tracking-wide">
                                    <tr>
                                        <th className="p-3 text-left">#</th>
                                        <th className="p-3 text-left">Doctor Id (PK)</th>
                                        <th className="p-3 text-left">Full Name</th>
                                        <th className="p-3 text-left">Specialization</th>
                                        <th className="p-3 text-left">Phone</th>
                                        <th className="p-3 text-left">Gender</th>
                                        <th className="p-3 text-left">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white">
                                    {doctors.map((doctor, index) => (
                                        <tr key={doctor._id} className="border-t border-sky-100 odd:bg-sky-50/60 hover:bg-cyan-100">
                                            <td className="p-3 align-top">{index + 1}</td>
                                            <td className="p-3 align-top"><span className="rounded bg-sky-700 px-2 py-1 text-xs font-bold text-white">{doctor.DoctorId}</span></td>
                                            <td className="p-3 align-top">{doctor.FullName}</td>
                                            <td className="p-3 align-top">{doctor.Specialization}</td>
                                            <td className="p-3 align-top">{doctor.PhoneNumber}</td>
                                            <td className="p-3 align-top">{doctor.Gender}</td>
                                            <td className="p-3 align-top flex gap-2">
                                                <button onClick={() => deleteDoctor(doctor._id)} className="px-3 py-1 bg-rose-600 text-white rounded hover:bg-rose-700">Delete</button>
                                                <Link to={`/UpdateDoctor/${doctor._id}`} className="px-3 py-1 bg-cyan-600 text-white rounded hover:bg-cyan-700">Edit</Link>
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

export default GetDoctor;
