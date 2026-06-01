import React, { useState, useEffect } from "react";
import axios from 'axios';
import { Link, useNavigate, useParams } from "react-router-dom";

function UpdatePatient() {
    const [msg, setMsg] = useState("");
    const [msgType, setMsgType] = useState("");
    const navigate = useNavigate();
    const { id } = useParams();
    const [patient, setPatient] = useState({
        PatientId: '',
        Username: '',
        Email: '',
        Password: '',
        Gender: '',
        PhoneNumber: ''
    });

    useEffect(() => {
        axios.get(`http://localhost:8080/api/getPatientById/${id}`)
            .then((res) => setPatient(res.data))
            .catch((error) => console.log("Failed to fetch patient", error));
    }, [id]);

    const inputHandler = (e) => {
        const { name, value } = e.target;
        setPatient({ ...patient, [name]: value });
    };

    const submitForm = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:8080/api/updatePatient/${id}`, patient);
            setMsg("Patient updated, redirecting to list...");
            setMsgType("well");
            setTimeout(() => navigate('/GetPatient'), 2000);
        } catch (error) {
            setMsg(`Failed to update patient: ${error.message}`);
            setMsgType("not");
        }
    };

    return (
        <div className="min-h-screen bg-blue-400 flex justify-center items-center">
            <div className="w-2xl bg-gray-50 p-4 shadow-lg rounded-lg">
                <h1 className="text-2xl p-2 font-bold">Update Patient</h1>
                <div className={`w-full p-2 font-medium text-center ${msgType === 'well' ? 'text-green-500' : 'text-red-500'}`}>{msg}</div>
                <form onSubmit={submitForm}>
                    <label className="block mt-2 font-medium">Patient Id (Primary Key)</label>
                    <input type="text" name="PatientId" value={patient.PatientId} onChange={inputHandler} required className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" />
                    <label className="block mt-2 font-medium">Username</label>
                    <input type="text" name="Username" value={patient.Username} onChange={inputHandler} required className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" />
                    <label className="block mt-2 font-medium">Email</label>
                    <input type="email" name="Email" value={patient.Email} onChange={inputHandler} required className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" />
                    <label className="block mt-2 font-medium">Password</label>
                    <input type="password" name="Password" value={patient.Password} onChange={inputHandler} required className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" />
                    <label className="block mt-2 font-medium">Gender</label>
                    <select name="Gender" value={patient.Gender} onChange={inputHandler} required className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400">
                        <option value="">Select gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                    <label className="block mt-2 font-medium">Phone Number</label>
                    <input type="text" name="PhoneNumber" value={patient.PhoneNumber} onChange={inputHandler} required className="w-full p-2 mt-1 rounded outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400" />
                    <button type="submit" className="mt-4 p-2 bg-blue-500 text-white rounded hover:bg-blue-700">Save Changes</button>
                    <Link to="/GetPatient" className="ml-3 p-2 bg-green-500 text-white rounded hover:bg-green-700">Back to List</Link>
                </form>
            </div>
        </div>
    );
}

export default UpdatePatient;
