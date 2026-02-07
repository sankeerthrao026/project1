const mongoose = require('mongoose');

const FileSchema = new mongoose.Schema({
    originalName: {
        type: String,
        required: true,
    },
    filename: {
        type: String,
        required: true,
    },
    mimeType: {
        type: String,
        required: true,
    },
    size: {
        type: Number,
        required: true,
    },
    path: {
        type: String,
        required: true,
    },
    uploadTime: {
        type: Date,
        default: Date.now,
    },
    analysisResult: {
        severity: String,
        analysis: String,
    }
});

module.exports = mongoose.model('File', FileSchema);
