import express, { response } from "express";
import cors from "cors";
import DBconnection from "./src/config/db.js";
import userRouter from "./src/routers/userRouter.js";
import PostRoutes from "./src/routers/postRouter.js";
import categoryRoutes from "./src/routers/categoryRouter.js";
import subcategoryRoutes from "./src/routers/subcategoryRouter.js";
import package_featuresRouter from "./src/routers/package_featureRoutes.js";
import packageRouter from "./src/routers/packageRoutes.js";
import countryRouter from "./src/routers/countryRoutes.js";
import stateRouter from "./src/routers/stateRoutes.js";
import districtRouter from "./src/routers/districtRoutes.js";
import contact_reportsRouter from "./src/routers/contact_reportsRouter.js";
import advertisement_addonsRouter from "./src/routers/advertisement_addonsRouter.js";
import subscribersRouter from "./src/routers/subscribersRouter.js";
import paymentHistoryRouter from "./src/routers/paymentHistoryRouter.js";
import package_featuresRouter from './src/routers/package_featureRoutes.js';
import packageRouter from './src/routers/packageRoutes.js';
import countryRouter from './src/routers/countryRoutes.js';
import stateRouter from './src/routers/stateRoutes.js';
import cityRouter from './src/routers/cityRoutes.js';
import customPropertiesRouter from './src/routers/customePropertyRoutes.js';
import reviewRouter from './src/routers/reviewRoutes.js';
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

DBconnection();

app.use("/api/users", userRouter);
// app.use(productRouter)
app.use(package_featuresRouter);
app.use("/images", express.static("public/images"));
app.use("/api/packages", packageRouter);
app.use("/api/country", countryRouter);
app.use("/api/state", stateRouter);
// app.use(districtRouter);
app.use(package_featuresRouter)
app.use('/images', express.static('public/images'));
app.use(packageRouter)
app.use(countryRouter)
app.use(stateRouter)
app.use("/api/city", cityRouter)


app.use("/api/posts", PostRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/subcategory", subcategoryRoutes);
app.use("/api/contact_reports", contact_reportsRouter);
app.use("/api/advertisement_addons", advertisement_addonsRouter);
app.use("/api/subscribers", subscribersRouter);
app.use("/api/paymentHistory", paymentHistoryRouter);
app.use("/api/customproperty", customPropertiesRouter);
app.use("/api/review", reviewRouter);


app.listen(5000, () => {
  console.log(`Server started at http://localhost:5000`);
});
