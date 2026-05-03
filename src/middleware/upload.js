const multer = require('multer');
const path = require('path');

// --- Storage Engine ---
// This tells Multer WHERE to save files and WHAT to name them
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // cb = callback. null = no error, 'uploads/' = save here
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    // Give each file a unique name: timestamp + original name
    // e.g. "1712345678901-avatar.png"
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  },
});

// --- File Filter ---
// This decides which file types are ALLOWED
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|pdf|docx|txt/;

  // Check the file extension
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  // Check the MIME type (the browser-reported type)
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true); // Accept the file
  } else {
    cb(new Error('Only images, PDFs, DOCX, and TXT files are allowed!'), false);
  }
};

// --- Multer Instance ---
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max file size
  fileFilter: fileFilter,
});

module.exports = upload;
