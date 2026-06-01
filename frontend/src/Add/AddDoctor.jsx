import React, { useState } from "react";
import axios from 'axios';
import { Link, useNavigate } from "react-router-dom";

function AddDoctor() {
    const [msg, setMsg] = useState("");
    const [msgType, setMsgType] = useState("");
    const navigate = useNavigate();
    const initialDoctor = {
        DoctorId: '',
        FullName: '',
        Gender: '',
        Specialization: '',
        PhoneNumber: ''
    };
    const [doctor, setDoctor] = useState(initialDoctor);

    const inputHandler = (e) => {
        const { name, value } = e.target;
        setDoctor({ ...doctor, [name]: value });
    };

    const submitForm = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:8080/api/addDoctor", doctor);
            setMsg("Doctor registered, redirecting to list...");
            setMsgType("well");
            setTimeout(() => navigate('/GetDoctor'), 2000);
        } catch (error) {
            setMsg(`Failed to register doctor: ${error.message}`);
            setMsgType("not");
        }
    };

    return (
        <div className="min-h-screen bg-blue-400 flex justify-center items-center">
            <div className="w-2xl bg-gray-50 p-4 shadow-lg rounded-lg">
                <h1 className="text-2xl p-2 font-bold">Add Doctor</h1>
                <div className={`w-full p-2 font-medium text-center ${msgType === 'well' ? 'text-green-500' : 'text-red-500'}`}>{msg}</div>
                <form onSubmit={submitForm}>
                    <label className="block mt-2 font-medium">Doctor Id (Primary Key)</label>
                    <input type="text" name="DoctorId" value={doctor.DoctorId} onChange={inputHandler} autoComplete="off" placeholder="Enter Doctor Id" required className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" />
                    <label className="block mt-2 font-medium">Full Name</label>
                    <input type="text" name="FullName" value={doctor.FullName} onChange={inputHandler} autoComplete="off" placeholder="Enter full name" required className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" />
                    <label className="block mt-2 font-medium">Gender</label>
                    <select name="Gender" value={doctor.Gender} onChange={inputHandler} required className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400">
                        <option value="">Select gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                    <label className="block mt-2 font-medium">Specialization</label>
                    <input type="text" name="Specialization" value={doctor.Specialization} onChange={inputHandler} autoComplete="off" placeholder="Enter specialization" required className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" />
                    <label className="block mt-2 font-medium">Phone Number</label>
                    <input type="text" name="PhoneNumber" value={doctor.PhoneNumber} onChange={inputHandler} autoComplete="off" placeholder="Enter phone number" required className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" />
                    <button type="submit" className="mt-4 p-2 bg-blue-500 text-white rounded hover:bg-blue-700">Save Doctor</button>
                    <Link to="/GetDoctor" className="ml-3 p-2 bg-green-500 text-white rounded hover:bg-green-700">View Doctors</Link>
                </form>
            </div>
        </div>
    );
}

export default AddDoctor;
