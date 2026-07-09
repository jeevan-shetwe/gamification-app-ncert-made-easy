const express = require('express');
const router = express.Router();
const authController = require('./auth.controller');

// @route   POST /api/auth/register
// @desc    Register a new user and send OTP
// @access  Public
router.post('/register', authController.register);

// @route   POST /api/auth/verify-otp
// @desc    Verify OTP for a user
// @access  Public
router.post('/verify-otp', authController.verifyOTP);

// @route   POST /api/auth/forgot-password
// @desc    Request OTP for password reset
// @access  Public
router.post('/forgot-password', authController.forgotPassword);

// @route   POST /api/auth/reset-password
// @desc    Reset password using OTP
// @access  Public
router.post('/reset-password', authController.resetPassword);

const { requireAuth } = require('../../common/middleware/auth.middleware');
const { uploadProfile } = require('../../common/middleware/upload.middleware');

// @route   POST /api/auth/login
// @desc    Login user and get token
// @access  Public
router.post('/login', authController.login);

// @route   PUT /api/auth/profile
// @desc    Update user profile and avatar
// @access  Private
router.put('/profile', requireAuth, uploadProfile.single('avatar'), authController.updateProfile);

module.exports = router;
