const multer = require('multer');

// Set up memory storage for Vercel serverless (read-only filesystem)
const storage = multer.memoryStorage();

// File filter (optional but good practice)
const fileFilter = (req, file, cb) => {
  // Accept all image files
  cb(null, true);
};

const uploadProfile = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

const uploadSubject = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

module.exports = { uploadProfile, uploadSubject };
