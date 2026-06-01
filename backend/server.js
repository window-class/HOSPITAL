import express from "express";
import cors from 'cors';
import mongoose from "mongoose";
import dotenv from 'dotenv';

import DoctorRoute from "./routes/DoctorRoute.js";
import PatientRoute from "./routes/PatientRoute.js";
import RecordRoute from "./routes/RecordRoute.js";
import AppointmentRoute from "./routes/AppointmentRoute.js";
import reportRoute from "./routes/report.js";

import authRoutes from './routes/auth.js';

const app = express();

app.use(express.json());
app.use(cors());
dotenv.config();

app.use("/api", DoctorRoute);
app.use("/api", PatientRoute);
app.use("/api", RecordRoute);
app.use("/api", AppointmentRoute);
app.use("/api", reportRoute);

app.use('/api/auth', authRoutes); 

const PORT = process.env.PORT || 9090;
const MONGO = process.env.MONGO;

mongoose.connect(MONGO)
    .then(() => {
        console.log("Database connected on path:", MONGO);
        app.listen(PORT, () => {
            console.log("Server runs on: ", PORT);
        })
    })
    .catch((error) => {
        console.log("Failed to connect or server crashed:", error);
    });