import express from 'express';
import { insert, getAllDoctors, getDoctorById, deleteDoctor, updateDoctor } from '../controllers/DoctorCont.js';

const doctorRoute = express.Router();

doctorRoute.post('/addDoctor', insert);
doctorRoute.get('/getDoctor', getAllDoctors);
doctorRoute.get('/getDoctorById/:id', getDoctorById);
doctorRoute.delete('/deleteDoctor/:id', deleteDoctor);
doctorRoute.put('/updateDoctor/:id', updateDoctor);

export default doctorRoute;
