import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function GetRecord() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/getRecord");
        setRecords(res.data);
      } catch (error) {
        console.log("Failed to fetch records", error);
      }
    };
    fetchRecords();
  }, []);

  const deleteRecord = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/deleteRecord/${id}`);
      setRecords((prev) => prev.filter((record) => record._id !== id));
    } catch (error) {
      console.log("Failed to delete record", error);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-amber-100 p-4">
        <div className="w-full max-w-6xl bg-white shadow-2xl rounded-lg overflow-hidden border border-amber-200">
        <div className="p-5 flex flex-col md:flex-row md:justify-between md:items-center bg-stone-800 text-amber-50 border-b-4 border-amber-400">
          <h1 className="text-2xl font-bold">Medical Records</h1>
          <Link to="/AddRecord" className="mt-3 md:mt-0 bg-amber-400 text-stone-950 px-4 py-2 rounded-md font-semibold hover:bg-amber-300">Add Record</Link>
        </div>
        <div className="p-4 overflow-x-auto">
          {records.length === 0 ? (
            <div className="py-8 text-center text-slate-600">No medical records yet. Add a record to get started.</div>
          ) : (
            <table className="min-w-full table-auto overflow-hidden shadow-sm border border-amber-100">
              <thead className="bg-amber-700 text-white uppercase text-xs tracking-wide">
                <tr>
                  <th className="p-3 text-left">#</th>
                  <th className="p-3 text-left">Record Id (PK)</th>
                  <th className="p-3 text-left">Doctor Id (FK)</th>
                  <th className="p-3 text-left">Patient Id (FK)</th>
                  <th className="p-3 text-left">Date</th>
                  <th className="p-3 text-left">Notes</th>
                  <th className="p-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {records.map((record, index) => (
                  <tr key={record._id} className="border-t border-amber-100 odd:bg-amber-50/70 hover:bg-orange-100">
                    <td className="p-3 align-top">{index + 1}</td>
                    <td className="p-3 align-top"><span className="rounded bg-amber-700 px-2 py-1 text-xs font-bold text-white">{record.RecordId}</span></td>
                    <td className="p-3 align-top"><span className="rounded border border-stone-300 bg-stone-100 px-2 py-1 text-xs font-semibold text-stone-700">{record.DoctorId?.DoctorId ?? record.DoctorId}</span></td>
                    <td className="p-3 align-top"><span className="rounded border border-amber-300 bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-900">{record.PatientId?.PatientId ?? record.PatientId}</span></td>
                    <td className="p-3 align-top">{record.RecordDate}</td>
                    <td className="p-3 align-top">{record.Diagnosis}</td>
                                        <td className="p-3 align-top">{record.Diagnosis}</td>
                    <td className="p-3 align-top flex gap-2">
                      <button onClick={() => deleteRecord(record._id)} className="px-3 py-1 bg-rose-600 text-white rounded hover:bg-rose-700">Delete</button>
                      <Link to={`/UpdateRecord/${record._id}`} className="px-3 py-1 bg-amber-600 text-white rounded hover:bg-amber-700">Edit</Link>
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

export default GetRecord;
