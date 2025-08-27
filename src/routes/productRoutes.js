import { Router } from "express";
import * as productController from "../controllers/productController.js";

const router = Router();

// Definimos rutas base
router.get("/", productController.getAllProducts);
router.get("/:pid", productController.getProductById);
router.post("/", productController.addProduct);
router.put("/:pid", productController.updateProduct);
router.delete("/:pid", productController.deleteProduct);

export default router;
