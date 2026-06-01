import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from './assets/Icon.png';
import HeroImage from './assets/HeroHealth.svg';
import { useAuth } from "./App";

function Home() {
    const { logoutUser, user } = useAuth();
    const navigate = useNavigate();
    const [query, setQuery] = useState("");

    const handleLogout = () => {
        logoutUser();
        navigate("/login");
    };

    const stats = [
        { id: 1, label: "Doctors", value: 12, color: "bg-cyan-500" , to: "/GetDoctor"},
        { id: 2, label: "Patients", value: 184, color: "bg-emerald-500", to: "/GetPatient" },
        { id: 3, label: "Records", value: 415, color: "bg-violet-500", to: "/GetRecord" },
        { id: 4, label: "Appointments", value: 23, color: "bg-fuchsia-500", to: "/GetAppointment" },
    ];

        return (
                <div className="min-h-screen flex flex-col bg-slate-100">
                        <header className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-sky-600 via-indigo-600 to-fuchsia-600 text-white shadow-lg">
                                <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                                        <div className="flex items-center gap-3">
                                                <img src={Icon} alt="logo" className="h-11 w-11 rounded-2xl object-cover shadow-xl" />
                                                <div>
                                                        <h2 className="text-lg font-semibold">Hello {user.username}, Welcome To Hospital Patient Management System</h2>
                                                        <p className="text-xs opacity-90">Health portal for administration</p>
                                                </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                                <nav className="hidden md:flex gap-4 font-medium">
                                                        <Link to="/GetDoctor" className="hover:underline">Doctors</Link>
                                                        <Link to="/GetPatient" className="hover:underline">Patients</Link>
                                                        <Link to="/GetRecord" className="hover:underline">Records</Link>
                                                        <Link to="/GetAppointment" className="hover:underline">Appointments</Link>
                                                        <Link to="/report" className="hover:underline">Report</Link>
                                                </nav>
                                                <button onClick={handleLogout} className="btn-danger">Logout</button>
                                        </div>
                                </div>
                        </header>

                        <main className="flex-grow pt-24 pb-12 px-4">
                                <div className="max-w-6xl mx-auto">
                                        <div className="rounded-3xl overflow-hidden bg-gradient-to-r from-sky-500 via-cyan-400 to-teal-500 shadow-2xl mb-8">
                                                <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] items-center p-6 lg:p-10">
                                                        <div>
                                                                <span className="inline-flex rounded-full bg-white/20 px-4 py-1 text-sm text-white/90 font-semibold">Patient management made easy</span>
                                                                <h1 className="mt-5 text-4xl md:text-5xl font-extrabold text-white">Hospital Patient Management System</h1>
                                                                <p className="mt-4 max-w-xl text-base md:text-lg text-white/90">Igenzura ry’abaganga, abarwayi, inyandiko z’ubuvuzi n’amasaha y’ibiganiro byose mu buryo bworoshye kandi bwizewe.</p>
                                                                <div className="mt-8 flex flex-wrap gap-3">
                                                                        <Link to="/GetPatient" className="btn-primary shadow-lg">Patients</Link>
                                                                        <Link to="/GetAppointment" className="btn-primary shadow-lg">Appointments</Link>
                                                                </div>
                                                        </div>

                                                        <div className="flex justify-center lg:justify-end">
                                                                <img src={HeroImage} alt="Health portal illustration" className="h-72 max-w-full rounded-[2rem] border border-white/30 shadow-2xl" />
                                                        </div>
                                                </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                                <Link to="/GetDoctor" className="block">
                                                        <div className="p-6 bg-white/95 rounded-3xl border border-slate-200 shadow-lg hover:shadow-2xl transition duration-300">
                                                                <div className="flex items-center justify-between gap-4">
                                                                        <div>
                                                                                <h3 className="text-xl font-semibold text-slate-900">Doctors</h3>
                                                                                <p className="text-sm text-slate-500">Manage medical staff</p>
                                                                        </div>
                                                                        <div className="rounded-2xl bg-sky-100 px-4 py-2 text-sky-700 font-bold">12</div>
                                                                </div>
                                                        </div>
                                                </Link>

                                                <Link to="/GetPatient" className="block">
                                                        <div className="p-6 bg-white/95 rounded-3xl border border-slate-200 shadow-lg hover:shadow-2xl transition duration-300">
                                                                <div className="flex items-center justify-between gap-4">
                                                                        <div>
                                                                                <h3 className="text-xl font-semibold text-slate-900">Patients</h3>
                                                                                <p className="text-sm text-slate-500">Patient records & history</p>
                                                                        </div>
                                                                        <div className="rounded-2xl bg-emerald-100 px-4 py-2 text-emerald-700 font-bold">184</div>
                                                                </div>
                                                        </div>
                                                </Link>

                                                <Link to="/GetRecord" className="block">
                                                        <div className="p-6 bg-white/95 rounded-3xl border border-slate-200 shadow-lg hover:shadow-2xl transition duration-300">
                                                                <div className="flex items-center justify-between gap-4">
                                                                        <div>
                                                                                <h3 className="text-xl font-semibold text-slate-900">Records</h3>
                                                                                <p className="text-sm text-slate-500">Medical records management</p>
                                                                        </div>
                                                                        <div className="rounded-2xl bg-violet-100 px-4 py-2 text-violet-700 font-bold">415</div>
                                                                </div>
                                                        </div>
                                                </Link>

                                                <Link to="/GetAppointment" className="block">
                                                        <div className="p-6 bg-white/95 rounded-3xl border border-slate-200 shadow-lg hover:shadow-2xl transition duration-300">
                                                                <div className="flex items-center justify-between gap-4">
                                                                        <div>
                                                                                <h3 className="text-xl font-semibold text-slate-900">Appointments</h3>
                                                                                <p className="text-sm text-slate-500">Schedule & visits</p>
                                                                        </div>
                                                                        <div className="rounded-2xl bg-fuchsia-100 px-4 py-2 text-fuchsia-700 font-bold">23</div>
                                                                </div>
                                                        </div>
                                                </Link>

                                                <Link to="/report" className="lg:col-span-3 block">
                                                        <div className="p-5 bg-blue-50 rounded-lg border border-blue-100 shadow-sm hover:shadow-md transition">
                                                                <div className="flex items-center justify-between">
                                                                        <div>
                                                                                <h3 className="text-lg font-semibold text-blue-700">Reports</h3>
                                                                                <p className="text-sm text-slate-500">Export and view consolidated summaries</p>
                                                                        </div>
                                                                        <div className="text-blue-600 font-bold">View</div>
                                                                </div>
                                                        </div>
                                                </Link>
                                        </div>
                                </div>
                        </main>

                        <footer className="w-full bg-white border-t">
                                <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-slate-500 flex justify-between">
                                        <div>&copy; 2026 Hospital Patient Management System</div>
                                        <div className="italic">Managed by {user.username}</div>
                                </div>
                        </footer>
                </div>
        );
}

export default Home;