import React, { useEffect, useState } from "react";
import axios from "axios";

function FinalReport() {
    const [report, setReport] = useState([]);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        axios.get("http://localhost:8080/api/report")
            .then((res) => {
                setReport(Array.isArray(res.data) ? res.data : []);
                setError("");
            })
            .catch((error) => {
                const errorMessage = error.response?.data?.errMsg || error.response?.data?.msg || error.message;
                setError(`Failed to fetch report data: ${errorMessage}`);
                setReport([]);
            });
    }, []);

    const filteredReport = report.filter((item) => {
        if (!fromDate && !toDate) return true;
        if (!item.AppointmentDate) return false;

        const itemDate = new Date(item.AppointmentDate);
        if (Number.isNaN(itemDate.getTime())) return false;

        const from = fromDate ? new Date(fromDate) : null;
        const to = toDate ? new Date(toDate) : null;

        if (from && itemDate < from) return false;
        if (to && itemDate > to) return false;
        return true;
    });

    const printHandle = () => {
        const printContent = document.getElementById("print");
        if (!printContent) {
            setError("Report table was not found for printing.");
            return;
        }

        const WinPrint = window.open("", "", "width=1000, height=700");
        if (!WinPrint) {
            setError("Print window was blocked. Please allow popups and try again.");
            return;
        }

        WinPrint.document.write(`
            <html>
                <head>
                    <title>Medical Final Report</title>
                    <style>
                        body { font-family: Arial, sans-serif; }
                        table { width: 100%; border-collapse: collapse; font-size: 12px; }
                        th, td { border: 1px solid #333; padding: 6px; text-align: left; }
                        th { background-color: #e5e7eb; }
                        h1 { text-align: center; }
                    </style>
                </head>
                <body>${printContent.innerHTML}</body>
            </html>
        `);
        WinPrint.document.close();
        WinPrint.focus();
        WinPrint.print();
        WinPrint.close();
    };

    const statusClass = (status) => {
        if (status === "Completed") return "bg-emerald-100 text-emerald-800 border-emerald-300";
        if (status === "Cancelled") return "bg-rose-100 text-rose-800 border-rose-300";
        return "bg-amber-100 text-amber-800 border-amber-300";
    };

    return (
        <div className="min-h-screen bg-teal-50 pb-10">
            <div className="max-w-7xl mx-auto px-4">
                <div className="mt-6 p-5 bg-white rounded-lg shadow-md border border-teal-200 flex flex-wrap items-center justify-center gap-6">
                    <div className="flex items-center gap-2">
                        <label className="font-semibold text-teal-900">From:</label>
                        <input type="date" className="border border-teal-300 rounded-md p-2 focus:ring-2 focus:ring-teal-400 outline-none" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
                    </div>
                    <div className="flex items-center gap-2">
                        <label className="font-semibold text-teal-900">To:</label>
                        <input type="date" className="border border-teal-300 rounded-md p-2 focus:ring-2 focus:ring-teal-400 outline-none" value={toDate} onChange={(e) => setToDate(e.target.value)} />
                    </div>
                    {(fromDate || toDate) && (
                        <button onClick={() => { setFromDate(""); setToDate(""); }} className="text-sm text-red-500 font-medium cursor-pointer hover:underline">
                            Clear Filters
                        </button>
                    )}
                </div>

                {error && (
                    <div className="mt-4 rounded-md border border-rose-200 bg-rose-50 p-3 text-center font-medium text-rose-700">
                        {error}
                    </div>
                )}

                <div id="print" className="mt-6 bg-white shadow-2xl rounded-lg overflow-x-auto border border-teal-200">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-teal-950 text-white">
                                <th className="p-4 text-2xl text-center" colSpan={12}>Medical Appointment Final Report</th>
                            </tr>
                            <tr className="bg-teal-700 text-white uppercase text-xs tracking-wide">
                                <th className="p-3">No</th>
                                <th className="p-3">Appointment Id (PK)</th>
                                <th className="p-3">Patient Id (FK)</th>
                                <th className="p-3">Patient Name</th>
                                <th className="p-3">Doctor Id (FK)</th>
                                <th className="p-3">Doctor Name</th>
                                <th className="p-3">Specialization</th>
                                <th className="p-3">Record Id (FK)</th>
                                <th className="p-3">Record Date</th>
                                <th className="p-3">Appointment Date</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Notes</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredReport.length > 0 ? (
                                filteredReport.map((item, index) => (
                                    <tr key={`${item.AppointmentId}-${index}`} className="border-b border-teal-100 odd:bg-teal-50/70 hover:bg-cyan-100 transition-colors">
                                        <td className="p-3 text-center font-bold text-gray-500">{index + 1}</td>
                                        <td className="p-3"><span className="rounded bg-teal-800 px-2 py-1 text-xs font-bold text-white">{item.AppointmentId}</span></td>
                                        <td className="p-3"><span className="rounded border border-cyan-300 bg-cyan-100 px-2 py-1 text-xs font-semibold text-cyan-900">{item.PatientId}</span></td>
                                        <td className="p-3">{item.PatientName}</td>
                                        <td className="p-3"><span className="rounded border border-teal-300 bg-teal-100 px-2 py-1 text-xs font-semibold text-teal-900">{item.DoctorId}</span></td>
                                        <td className="p-3">{item.DoctorName}</td>
                                        <td className="p-3">{item.Specialization}</td>
                                        <td className="p-3"><span className="rounded border border-slate-300 bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">{item.RecordId}</span></td>
                                        <td className="p-3">{item.RecordDate || "-"}</td>
                                        <td className="p-3">{item.AppointmentDate}</td>
                                        <td className="p-3"><span className={`rounded border px-2 py-1 text-xs font-bold ${statusClass(item.Status)}`}>{item.Status}</span></td>
                                        <td className="p-3">{item.Notes || "-"}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={12} className="p-10 text-center text-gray-400 italic">
                                        No appointment report data found for the selected date range.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="mt-8 flex justify-center">
                    <button className="text-white px-8 py-3 font-bold bg-teal-800 hover:bg-teal-900 transition-all rounded-lg shadow-lg" onClick={printHandle}>
                        Print Full Report
                    </button>
                </div>
            </div>
        </div>
    );
}

export default FinalReport;
