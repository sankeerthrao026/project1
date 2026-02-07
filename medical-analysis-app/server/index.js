const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const File = require('./models/File');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Multer Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        const filetypes = /pdf|txt|png|jpg|jpeg|doc|docx/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = filetypes.test(file.mimetype);

        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb('Error: File type not supported!');
        }
    }
});

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

// Mock AI Logic
const generateAnalysis = () => {
    const severities = ['Low', 'Medium', 'High', 'Critical'];
    const severity = severities[Math.floor(Math.random() * severities.length)];

    const explanations = {
        'Low': 'The uploaded sample shows benign characteristics with no signs of active malignancy. Regular monitoring is recommended.',
        'Medium': 'Some atypical cells were detected. While not conclusively malignant, further investigation and a follow-up biopsy are advised.',
        'High': 'The sample exhibits clear signs of malignancy with rapid cell division. Immediate consultation with an oncologist is required.',
        'Critical': 'Advanced stage malignancy detected with potential for metastasis. Urgent medical intervention is critical.'
    };

    return {
        severity,
        analysis: explanations[severity]
    };
};

// Routes
app.get('/', (req, res) => {
    res.send('Medical Analysis API Running');
});

app.post('/api/upload', upload.array('files', 5), async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ error: 'No files uploaded' });
        }

        const savedFiles = [];

        // Simulate AI processing delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        const analysisResult = generateAnalysis();

        for (const file of req.files) {
            const newFile = new File({
                originalName: file.originalname,
                filename: file.filename,
                mimeType: file.mimetype,
                size: file.size,
                path: file.path,
                analysisResult: analysisResult // Attaching same analysis for the batch for simplicity
            });

            const savedFile = await newFile.save();
            savedFiles.push(savedFile);
        }

        res.json({
            message: 'Files uploaded and analyzed successfully',
            files: savedFiles,
            severity: analysisResult.severity,
            analysis: analysisResult.analysis
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error during processing' });
    }
});

app.post('/api/analyze', async (req, res) => {
    try {
        const { medicalText } = req.body;

        if (!medicalText || medicalText.trim().length === 0) {
            return res.status(400).json({ error: 'Please enter medical data to analyze.' });
        }

        // Simulate AI processing delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        const analysisResult = generateAnalysis();

        // In a real app, we would process 'medicalText' here

        res.json({
            message: 'Analysis completed successfully',
            severity: analysisResult.severity,
            analysis: analysisResult.analysis
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error during analysis' });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
