import { postState, getState, deleteState, updateState } from '../controllers/stateControllers.js'
import express from 'express';
import authMiddleware from "../middleware/auth.js";

const stateRouter = express.Router();

stateRouter.post('/createstate', authMiddleware, postState);
stateRouter.get('/getstate/:id?', authMiddleware, getState);
stateRouter.delete('/deletestate/:id',authMiddleware, deleteState);
stateRouter.put('/updatestate/:id', authMiddleware, updateState); // Fetch all countries


export default stateRouter;