const express = require('express');
const router = express.Router();
const authRoutes = require('../modules/auth/auth.routes');
const studentRoutes = require('../modules/student/student.routes');
const teacherRoutes = require('../modules/teachers/teacher.routes');
const forumRoutes = require('../modules/forum/forum.routes');

// Mount routes
router.use('/auth', authRoutes);
router.use('/student', studentRoutes);
router.use('/teacher', teacherRoutes);
router.use('/forum', forumRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'API is running smoothly!' });
});

module.exports = router;
