import express from 'express';
import { protectRoute } from '../middlewares/auth';
import { createOrder } from '../controllers/orderController';

const router = express.Router();

// router.post('/', protectRoute as any, createOrder); 
router.post('/', createOrder); // juste pour le test

export default router;