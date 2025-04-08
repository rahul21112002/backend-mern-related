import { postState, getState, deleteState, updateState } from '../controllers/stateControllers.js'
import express from 'express';

const stateRouter = express.Router();

stateRouter.post('/createstate', postState);
stateRouter.get('/getstate/:id?', getState);
stateRouter.delete('/deletestate/:id', deleteState);
stateRouter.put('/updatestate/:id', updateState); // Fetch all countries


export default stateRouter;