import express from 'express';

import { report } from '../controllers/reportCont.js';

const reportRoute = express.Router();

reportRoute.get("/report", report);

export default reportRoute;

// http://localhost:8080/api/report