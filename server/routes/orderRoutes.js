import express from 'express';
import {
    placeOrder,
    getMyOrders,
    getAllOrders,
    updateOrderStatus
} from '../controllers/orderController.js';

import authMiddleware from '../middleware/authMiddleware.js';
import adminMiddleware from '../middleware/adminMiddleware.js';

const router = express.Router();


router.post("/place", authMiddleware, placeOrder);

router.get("/my-orders", authMiddleware, getMyOrders);

router.get("/all", authMiddleware, adminMiddleware, getAllOrders);

router.put("/status/:id", authMiddleware, adminMiddleware, updateOrderStatus);


export default router;