import express from 'express';
const router = express.Router();
import { register, login } from '../controllers/authController.js';

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', register);

// @route   POST /api/auth/login
// @desc    Login user and get token
// @access  Public
router.post('/login', login);

export default router;
