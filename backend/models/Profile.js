const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  name: { type: String, default: 'Alex Johnson' },
  email: { type: String, default: 'alex.johnson@student.edu' },
  university: { type: String, default: 'Tech University' },
  course: { type: String, default: 'B.Tech Computer Science' },
  year: { type: String, default: '3rd Year' },
  bio: { type: String, default: 'Passionate full-stack developer and AI enthusiast.' },
  avatar: { type: String, default: null },
  skills: [{ type: String }],
  achievements: [{ type: String }],
  socialLinks: {
    github: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    portfolio: { type: String, default: '' },
  },
}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);
