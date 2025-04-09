import { postCity, getCity, deleteCity, updateCity } from '../controllers/cityControllers.js';
import express from 'express';
import authMiddleware from "../middleware/auth.js";

const cityRouter = express.Router();

cityRouter.post('/createcity', authMiddleware, postCity);
cityRouter.get('/getcity/:id?', authMiddleware, getCity);
cityRouter.delete('/deletecity/:id', authMiddleware, deleteCity);
cityRouter.put('/updatecity/:id', authMiddleware, updateCity);


export default cityRouter;