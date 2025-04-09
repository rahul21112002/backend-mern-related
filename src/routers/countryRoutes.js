import { postCountry, getCountry, deleteCountry, updateCountry } from '../controllers/countryController.js'
import express from 'express';
import authMiddleware from "../middleware/auth.js";

const countryRouter = express.Router();

countryRouter.post('/createcountry', authMiddleware, postCountry);
countryRouter.get('/getcountry/:id?', authMiddleware, getCountry);
countryRouter.delete('/deletecountry/:id', authMiddleware, deleteCountry);
countryRouter.put('/updatecountry/:id', authMiddleware, updateCountry); 


export default countryRouter;