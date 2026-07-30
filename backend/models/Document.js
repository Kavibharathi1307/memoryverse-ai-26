const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: {
    type: String,
    enum: ['certificate', 'project', 'internship', 'resume', 'achievement', 'skill', 'other'],
    default: 'other',
  },
  category: {
    type: String,
    enum: ['Certificates', 'Projects', 'Internships', 'Resume', 'Achievements', 'Skills', 'Other'],
    default: 'Other',
  },
  description: { type: String, default: '' },
  date: { type: String, default: '' },
  fileType: { type: String, default: '' },
  fileName: { type: String, default: '' },
  filePath: { type: String, default: '' },
  skills: [{ type: String }],
  institution: { type: String, default: '' },
  icon: { type: String, default: 'document' },
}, { timestamps: true });

module.exports = mongoose.model('Document', documentSchema);
