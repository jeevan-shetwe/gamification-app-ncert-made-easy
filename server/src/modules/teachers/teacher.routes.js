const express = require('express');
const router = express.Router();
const teacherController = require('./teacher.controller');
const { requireAuth } = require('../../common/middleware/auth.middleware');
const { uploadSubject } = require('../../common/middleware/upload.middleware');

const requireTeacher = (req, res, next) => {
  if (req.user && req.user.role === 'teacher') {
    next();
  } else {
    return res.status(403).json({ success: false, message: 'Access denied: Teachers only' });
  }
};

const authAndTeacher = [requireAuth, requireTeacher];

// Students
router.get('/students', authAndTeacher, teacherController.getStudents);

// Content Hierarchy
router.get('/content', authAndTeacher, teacherController.getContentHierarchy);

// Subjects
router.post('/subjects', authAndTeacher, uploadSubject.single('image'), teacherController.createSubject);
router.put('/subjects/:id', authAndTeacher, uploadSubject.single('image'), teacherController.updateSubject);
router.delete('/subjects/:id', authAndTeacher, teacherController.deleteSubject);

// Topics (Chapters)
router.post('/topics', authAndTeacher, teacherController.createTopic);
router.put('/topics/:id', authAndTeacher, teacherController.updateTopic);
router.delete('/topics/:id', authAndTeacher, teacherController.deleteTopic);

// Activities
router.post('/activities', authAndTeacher, teacherController.createActivity);
router.put('/activities/:id', authAndTeacher, teacherController.updateActivity);
router.delete('/activities/:id', authAndTeacher, teacherController.deleteActivity);

// Activity Content (Questions & Options)
router.get('/activities/:id/content', authAndTeacher, teacherController.getActivityContent);
router.post('/activities/:id/content', authAndTeacher, teacherController.saveActivityContent);

module.exports = router;
