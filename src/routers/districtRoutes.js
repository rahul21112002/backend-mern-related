import { postDistrict, getDistrict, deleteDistrict, updateDistrict } from '../controllers/districtControllers.js'
import express from 'express';

const districtRouter = express.Router();

districtRouter.post('/createdistrict', postDistrict);
districtRouter.get('/getdistrict/:id?', getDistrict);
districtRouter.delete('/deletedistrict/:id', deleteDistrict);
districtRouter.put('/updatedistrict/:id', updateDistrict); // Fetch all countries


export default districtRouter;