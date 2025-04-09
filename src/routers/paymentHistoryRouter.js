import express from 'express';
import {
    create_Payment,
    getAll_Payments,
    get_Payment_ById,
    update_Payment,
    delete_Payment,
} from '../controllers/paymentHistoryController.js';
import authMiddleware from "../middleware/auth.js";

const paymentHistoryRouter = express.Router();

paymentHistoryRouter.post('/create', authMiddleware, create_Payment);
paymentHistoryRouter.get('/getall', authMiddleware, getAll_Payments);
paymentHistoryRouter.get('/getbyid/:id', authMiddleware, get_Payment_ById);
paymentHistoryRouter.put('/updatebyid/:id', authMiddleware, update_Payment);
paymentHistoryRouter.delete('/deletebyid/:id', authMiddleware, delete_Payment);

export default paymentHistoryRouter;
