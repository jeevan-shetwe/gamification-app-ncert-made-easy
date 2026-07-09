const express = require('express');
const router = express.Router();
const studentController = require('./student.controller');
const { requireAuth } = require('../../common/middleware/auth.middleware');

// Progress & Leaderboard
router.get('/progress', requireAuth, studentController.getProgress);
router.get('/leaderboard', requireAuth, studentController.getLeaderboard);

// Activities
router.get('/subjects', requireAuth, studentController.getSubjects);
router.get('/topic/:id/activities', requireAuth, studentController.getTopicActivities);
router.get('/activity/:id', requireAuth, studentController.getActivity);
router.post('/attempt', requireAuth, studentController.submitAttempt);

// Rewards & Themes
router.get('/badges', requireAuth, studentController.getBadges);
router.post('/purchase-badge', requireAuth, studentController.purchaseBadge);
router.post('/purchase-theme', requireAuth, studentController.purchaseTheme);
router.post('/apply-theme', requireAuth, studentController.applyTheme);

module.exports = router;
