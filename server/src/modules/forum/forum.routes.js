const express = require('express');
const router = express.Router();
const forumController = require('./forum.controller');
const { requireAuth } = require('../../common/middleware/auth.middleware');

// All forum routes require authentication (both teachers and students can access)
router.use(requireAuth);

// @route   GET /api/forum/questions
// @desc    Get all questions and replies
router.get('/questions', forumController.getQuestions);

// @route   POST /api/forum/questions
// @desc    Create a new question
router.post('/questions', forumController.createQuestion);

// @route   POST /api/forum/questions/:id/replies
// @desc    Reply to a question
router.post('/questions/:id/replies', forumController.createReply);

module.exports = router;
