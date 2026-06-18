import express from 'express';  

import {
    addProduct,
    getProducts,
    deleteProduct,
    updateProduct,
    getSingleProduct,
} from "../controllers/productController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from '../middleware/adminMiddleware.js';

const router = express.Router();


router.post(
    "/add", 
    authMiddleware,
    adminMiddleware,
    addProduct
);

router.get("/", getProducts);


router.get("/:id", getSingleProduct);

router.put(
    "/update/:id",
    authMiddleware,
    adminMiddleware,
    updateProduct
);


router.delete(
    "/delete/:id",
    authMiddleware,
    adminMiddleware,
    deleteProduct
);


export default router;