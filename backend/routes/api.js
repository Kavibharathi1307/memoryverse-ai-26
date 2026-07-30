const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const ctrl = require('../controllers/documentController');

// Dashboard
router.get('/dashboard', ctrl.getDashboard);

// Documents
router.get('/documents', ctrl.getDocuments);
router.get('/documents/:id', ctrl.getDocumentById);

// Upload
router.post('/upload', upload.single('file'), ctrl.uploadDocument);

// Timeline
router.get('/timeline', ctrl.getTimeline);

// Profile
router.get('/profile', ctrl.getProfile);

// Search
router.get('/search', ctrl.searchDocuments);

// AI Assistant
router.post('/assistant', ctrl.askAssistant);

// Knowledge Graph
router.get('/knowledge-graph', ctrl.getKnowledgeGraph);

module.exports = router;
