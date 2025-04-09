import express from 'express';
import {
    create_advertisement_addons,
    getAll_advertisement_addons,
    get_advertisement_addons,
    update_advertisement_addons,
    delete_advertisement_addons
} from "../controllers/advertisement_addonsController.js";
import authMiddleware from '../middleware/auth.js';

const advertisement_addonsRouter = express.Router();

advertisement_addonsRouter.post('/create', authMiddleware, create_advertisement_addons);
advertisement_addonsRouter.get('/getall', authMiddleware, getAll_advertisement_addons);
advertisement_addonsRouter.get('/getbyid/:id', authMiddleware, get_advertisement_addons);
advertisement_addonsRouter.put('/updatebyid/:id', authMiddleware, update_advertisement_addons);
advertisement_addonsRouter.delete('/deletebyid/:id', authMiddleware, delete_advertisement_addons);

export default advertisement_addonsRouter;
