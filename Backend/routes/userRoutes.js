import express from 'express';
const router = express.Router();
import { 
  authUser, 
  registerUser, 
  logoutUser, 
  getUserProfile,
  getUsers,      // Naya: Admin ke liye
  deleteUser,    // Naya: Admin ke liye
  getUserById,   // Naya: Admin ke liye
  updateUser     // Naya: Admin ke liye
} from '../controllers/userController.js';
import { protect, admin } from '../middleware/authmiddleware.js';

// --- Public & User Routes ---
router.post('/', registerUser);
router.post('/login', authUser);
router.post('/logout', logoutUser);
router.route('/profile').get(protect, getUserProfile);

// --- 🚩 Admin Only Routes ---
// Sabhi users ko dekhne ke liye GET /api/users
router.route('/').get(protect, admin, getUsers);

// Kisi specific user ko delete karne, dekhne ya update (Admin banane) ke liye
router.route('/:id')
  .delete(protect, admin, deleteUser)
  .get(protect, admin, getUserById)
  .put(protect, admin, updateUser);

export default router;