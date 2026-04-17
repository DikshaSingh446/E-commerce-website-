import express from 'express';
const router = express.Router();
import {
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  updateOrderToDelivered,
  getMyOrders,
  getOrders,
  requestOrderReturn,   // 🚩 Naya import
  approveOrderReturn,    // 🚩 Naya import
} from '../controllers/orderController.js';
import { protect, admin } from '../middleware/authmiddleware.js';

// 1. User ke apne orders (Hamesha upar rakhein)
router.route('/mine').get(protect, getMyOrders);

// 2. Base routes (Create & Admin Get All)
router.route('/')
  .post(protect, addOrderItems)
  .get(protect, admin, getOrders);

// 3. Specific Order Details
router.route('/:id').get(protect, getOrderById);

// 4. Order Status Updates
router.route('/:id/pay').put(protect, updateOrderToPaid);
router.route('/:id/deliver').put(protect, admin, updateOrderToDelivered);

// 🚩 5. RETURN ROUTES
// User return request dalega
router.route('/:id/return-request').put(protect, requestOrderReturn);

// Admin return approve karega
router.route('/:id/return-approve').put(protect, admin, approveOrderReturn);

export default router;