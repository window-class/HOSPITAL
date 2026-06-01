import express from 'express';
import { insert, getAllPatients, getPatientById, deletePatient, updatePatient } from '../controllers/PatientCont.js';

const patientRoute = express.Router();

patientRoute.post('/addPatient', insert);
patientRoute.get('/getPatient', getAllPatients);
patientRoute.get('/getPatientById/:id', getPatientById);
patientRoute.delete('/deletePatient/:id', deletePatient);
patientRoute.put('/updatePatient/:id', updatePatient);

export default patientRoute;
