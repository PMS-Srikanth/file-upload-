const fs = require('fs');
const path = require('path');
const File = require('../models/File');

// @desc    Upload a file
// @route   POST /api/upload
// @access  Public
const uploadFile = async (req, res) => {
  try {
    // If no file was sent, req.file will be undefined
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a file' });
    }

    // req.file is populated by Multer with all file details
    const { originalname, filename, mimetype, size, path: filePath } = req.file;

    // Save the file metadata to MongoDB
    const file = await File.create({
      originalName: originalname,
      filename: filename,
      mimetype: mimetype,
      size: size,
      path: filePath,
    });

    res.status(201).json({
      message: 'File uploaded successfully',
      file,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all uploaded files
// @route   GET /api/upload
// @access  Public
const getAllFiles = async (req, res) => {
  try {
    const files = await File.find().sort({ createdAt: -1 });
    res.status(200).json({
      count: files.length,
      files,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single file by ID
// @route   GET /api/upload/:id
// @access  Public
const getFileById = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);

    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    res.status(200).json(file);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a file
// @route   DELETE /api/upload/:id
// @access  Public
const deleteFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);

    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    // Step 1: Delete the actual file from disk
    const filePath = path.resolve(file.path);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath); // unlinkSync = delete file from filesystem
    }

    // Step 2: Delete the metadata from MongoDB
    await file.deleteOne();

    res.status(200).json({ message: 'File deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { uploadFile, getAllFiles, getFileById, deleteFile };
