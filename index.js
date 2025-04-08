import express, { response } from "express";
import cors from "cors";
import DBconnection from "./src/config/db.js";
import userRouter from "./src/routers/userRouter.js";
import PostRoutes from "./src/routers/postRouter.js";
import categoryRoutes from "./src/routers/categoryRouter.js";
import subcategoryRoutes from "./src/routers/subcategoryRouter.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

DBconnection();

app.use(userRouter);
app.use("/api/posts", PostRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/subcategory", subcategoryRoutes);

app.listen(5000, () => {
  console.log(`Server started at http://localhost:5000`);
});
