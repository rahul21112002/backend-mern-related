import express from 'express';
import {
    create_Subscriber,
    getAll_Subscribers,
    get_Subscriber_ById,
    update_Subscriber,
    delete_Subscriber,
} from '../controllers/subscribersController.js';
import authMiddleware from "../middleware/auth.js";


const subscribersRouter = express.Router();

subscribersRouter.post('/create',authMiddleware, create_Subscriber);
subscribersRouter.get('/getall', authMiddleware, getAll_Subscribers);
subscribersRouter.get('/getbyid/:id', authMiddleware, get_Subscriber_ById);
subscribersRouter.put('/updatebyid/:id', authMiddleware, update_Subscriber);
subscribersRouter.delete('/deletebyid/:id', authMiddleware, delete_Subscriber);

export default subscribersRouter;
