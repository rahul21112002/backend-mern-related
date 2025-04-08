import { postCountry, getCountry, deleteCountry, updateCountry } from '../controllers/countryController.js'
import express from 'express';

const countryRouter = express.Router();

countryRouter.post('/createcountry', postCountry);
countryRouter.get('/getcountry/:id?', getCountry);
countryRouter.delete('/deletecountry/:id', deleteCountry);
countryRouter.put('/updatecountry/:id', updateCountry); // Fetch all countries


export default countryRouter;