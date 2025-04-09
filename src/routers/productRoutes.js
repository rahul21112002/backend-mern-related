import express from "express"
import { upload, postProduct ,getProducts } from '../controllers/productsController.js'
import authMiddleware from "../middleware/auth.js";

const productRouter = express.Router()

productRouter.post("/postproducts", authMiddleware, upload.single('image'),postProduct)
productRouter.get("/getproducts/:id?", authMiddleware, getProducts)

export default productRouter