const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure directory exists
const uploadDir = path.join(__dirname, '../../../uploads/profiles');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Set up storage engine
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    let ext = path.extname(file.originalname);
    if (!ext) ext = '.jpg'; // Default to jpg if file has no extension
    cb(null, 'profile-' + uniqueSuffix + ext);
  }
});

// Ensure subject directory exists
const subjectUploadDir = path.join(__dirname, '../../../uploads/subjects');
if (!fs.existsSync(subjectUploadDir)) {
  fs.mkdirSync(subjectUploadDir, { recursive: true });
}

// Set up storage engine for subjects
const subjectStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, subjectUploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    let ext = path.extname(file.originalname);
    if (!ext) ext = '.jpg'; // Default to jpg if file has no extension
    cb(null, 'subject-' + uniqueSuffix + ext);
  }
});

// File filter (optional but good practice)
const fileFilter = (req, file, cb) => {
  // Be very lenient since some users upload files with no extensions
  // We will accept them and let the filename function append .jpg
  cb(null, true);
};

const uploadProfile = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

const uploadSubject = multer({ 
  storage: subjectStorage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

module.exports = { uploadProfile, uploadSubject };
