const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const {
  uploadFile,
  getAllFiles,
  getFileById,
  deleteFile,
} = require('../controllers/uploadController');

// POST   /api/upload      → upload a file
// 'upload.single("file")' means: accept ONE file from a field named "file"
router.post('/', upload.single('file'), uploadFile);

// GET    /api/upload      → get all files
router.get('/', getAllFiles);

// GET    /api/upload/:id  → get single file info
router.get('/:id', getFileById);

// DELETE /api/upload/:id  → delete a file
router.delete('/:id', deleteFile);

module.exports = router;
