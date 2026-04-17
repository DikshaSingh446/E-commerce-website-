import express from 'express';
const router = express.Router();
import { 
  getProducts, 
  getProductById,
  createProduct,    // Naya: Admin ke liye
  updateProduct,    // Naya: Admin ke liye
  deleteProduct     // Naya: Admin ke liye
} from '../controllers/productController.js';
import { protect, admin } from '../middleware/authmiddleware.js';

// --- Public Routes ---
router.route('/').get(getProducts);
router.route('/:id').get(getProductById);

// --- Admin Routes (Secured) ---
// 🚩 '/' par POST request se naya product banega
router.route('/').post(protect, admin, createProduct);

// 🚩 '/:id' par PUT (update) aur DELETE request
router.route('/:id')
  .put(protect, admin, updateProduct)
  .delete(protect, admin, deleteProduct);

export default router;