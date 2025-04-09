import express, { response } from "express";
import cors from "cors";
import DBconnection from "./src/config/db.js";
import userRouter from "./src/routers/userRouter.js";
import PostRoutes from "./src/routers/postRouter.js";
import categoryRoutes from "./src/routers/categoryRouter.js";
import subcategoryRoutes from "./src/routers/subcategoryRouter.js";
import package_featuresRouter from './src/routers/package_featureRoutes.js';
import packageRouter from './src/routers/packageRoutes.js';
import countryRouter from './src/routers/countryRoutes.js';
import stateRouter from './src/routers/stateRoutes.js';
import districtRouter from './src/routers/districtRoutes.js';
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

DBconnection()

app.use("/api/users", userRouter)
// app.use(productRouter)
app.use(package_featuresRouter)
app.use('/images', express.static('public/images'));
app.use(packageRouter)
app.use(countryRouter)
app.use(stateRouter)
app.use(districtRouter)


app.use("/api/posts", PostRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/subcategory", subcategoryRoutes);


app.listen(5000, () => {
  console.log(`Server started at http://localhost:5000`);
});
