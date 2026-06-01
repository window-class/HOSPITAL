import express from 'express';
import { insert, getAllRecords, getRecordById, deleteRecord, updateRecord } from '../controllers/RecordCont.js';

const recordRoute = express.Router();

recordRoute.post('/addRecord', insert);
recordRoute.get('/getRecord', getAllRecords);
recordRoute.get('/getRecordById/:id', getRecordById);
recordRoute.delete('/deleteRecord/:id', deleteRecord);
recordRoute.put('/updateRecord/:id', updateRecord);

export default recordRoute;
