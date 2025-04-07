import express, { response } from 'express';
import cors from 'cors';
import DBconnection from './src/config/db.js';
import userRouter from "./src/routers/userRouter.js"
import productRouter from './src/routers/productRoutes.js';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

DBconnection()

    app.use(userRouter)
    app.use(productRouter)

app.listen(5000, () => {
    console.log(`Server started at http://localhost:5000`);
});