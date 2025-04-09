import { postDistrict, getDistrict, deleteDistrict, updateDistrict } from '../controllers/districtControllers.js'
import express from 'express';
import authMiddleware from "../middleware/auth.js";

const districtRouter = express.Router();

districtRouter.post('/createdistrict', authMiddleware, postDistrict);
districtRouter.get('/getdistrict/:id?', authMiddleware, getDistrict);
districtRouter.delete('/deletedistrict/:id', authMiddleware, deleteDistrict);
districtRouter.put('/updatedistrict/:id', authMiddleware, updateDistrict); // Fetch all countries


export default districtRouter;