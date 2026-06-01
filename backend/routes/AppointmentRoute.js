import express from 'express';
import { insert, getAllAppointments, getAppointmentById, deleteAppointment, updateAppointment } from '../controllers/AppointmentCont.js';

const appointmentRoute = express.Router();

appointmentRoute.post('/addAppointment', insert);
appointmentRoute.get('/getAppointment', getAllAppointments);
appointmentRoute.get('/getAppointmentById/:id', getAppointmentById);
appointmentRoute.delete('/deleteAppointment/:id', deleteAppointment);
appointmentRoute.put('/updateAppointment/:id', updateAppointment);

export default appointmentRoute;
