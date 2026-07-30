const Document = require('../models/Document');
const Profile = require('../models/Profile');

// -------------------------------------------------------------------
// In-memory fallback store (used when MongoDB is not available)
// -------------------------------------------------------------------
let useMemoryFallback = false;
const memoryStore = {
  documents: [],
  profile: null,
};

// -------------------------------------------------------------------
// Auto-detect MongoDB availability and seed defaults
// -------------------------------------------------------------------
const ensureData = async () => {
  try {
    // Test if Mongoose is connected
    const dbState = require('mongoose').connection.readyState;
    if (dbState !== 1) {
      useMemoryFallback = true;
      // Seed in-memory data on first call
      if (memoryStore.documents.length === 0) {
        const { seedDocuments, seedProfile } = require('../seed/seedData');
        memoryStore.documents.push(...seedDocuments);
        memoryStore.profile = seedProfile;
      }
      return;
    }
    useMemoryFallback = false;
    // Seed MongoDB if empty
    const count = await Document.countDocuments();
    if (count === 0) {
      const { seedDocuments, seedProfile } = require('../seed/seedData');
      await Document.insertMany(seedDocuments);
      await Profile.create(seedProfile);
    }
  } catch {
    useMemoryFallback = true;
    if (memoryStore.documents.length === 0) {
      const { seedDocuments, seedProfile } = require('../seed/seedData');
      memoryStore.documents.push(...seedDocuments);
      memoryStore.profile = seedProfile;
    }
  }
};

// =========================== API Handlers ===========================

// GET  /api/dashboard
exports.getDashboard = async (req, res) => {
  try {
    await ensureData();

    if (useMemoryFallback) {
      const docs = memoryStore.documents;
      const cats = {};
      docs.forEach(d => { cats[d.category] = (cats[d.category] || 0) + 1; });
      const total = docs.length;
      return res.json({
        success: true,
        data: {
          totalDocuments: total,
          projects: docs.filter(d => d.type === 'project').length,
          certificates: docs.filter(d => d.type === 'certificate').length,
          skills: [...new Set(docs.flatMap(d => d.skills))].length,
          internships: docs.filter(d => d.type === 'internship').length,
          achievements: docs.filter(d => d.type === 'achievement').length,
          recentUploads: docs.slice(-5).reverse(),
          categoryBreakdown: Object.entries(cats).map(([name, value]) => ({
            name, value,
            color: getCategoryColor(name),
          })),
        },
      });
    }

    const docs = await Document.find().lean();
    const cats = {};
    docs.forEach(d => { cats[d.category] = (cats[d.category] || 0) + 1; });
    const total = docs.length;

    res.json({
      success: true,
      data: {
        totalDocuments: total,
        projects: docs.filter(d => d.type === 'project').length,
        certificates: docs.filter(d => d.type === 'certificate').length,
        skills: [...new Set(docs.flatMap(d => d.skills))].length,
        internships: docs.filter(d => d.type === 'internship').length,
        achievements: docs.filter(d => d.type === 'achievement').length,
        recentUploads: docs.slice(-5).reverse(),
        categoryBreakdown: Object.entries(cats).map(([name, value]) => ({
          name, value,
          color: getCategoryColor(name),
        })),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET  /api/documents
exports.getDocuments = async (req, res) => {
  try {
    await ensureData();
    const { category, type } = req.query;

    if (useMemoryFallback) {
      let result = [...memoryStore.documents];
      if (category) result = result.filter(d => d.category === category);
      if (type) result = result.filter(d => d.type === type);
      return res.json({ success: true, data: result });
    }

    const filter = {};
    if (category) filter.category = category;
    if (type) filter.type = type;
    const docs = await Document.find(filter).lean();
    res.json({ success: true, data: docs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET  /api/documents/:id
exports.getDocumentById = async (req, res) => {
  try {
    await ensureData();

    if (useMemoryFallback) {
      const doc = memoryStore.documents.find(d => d.id === parseInt(req.params.id));
      if (!doc) return res.status(404).json({ success: false, message: 'Not found' });
      return res.json({ success: true, data: doc });
    }

    const doc = await Document.findById(req.params.id).lean();
    if (!doc) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: doc });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/upload
exports.uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const { title, description } = req.body;
    const fileName = req.file.originalname;
    const filePath = `/uploads/${req.file.filename}`;
    const fileType = req.file.mimetype;

    // Keyword-based auto-categorization
    const lowerName = fileName.toLowerCase();
    const lowerDesc = (description || '').toLowerCase();
    const text = lowerName + ' ' + lowerDesc;

    let type = 'other';
    let category = 'Other';

    if (/resume|cv|curriculum\s*vitae/.test(text)) {
      type = 'resume'; category = 'Resume';
    } else if (/certif|diploma|degree|completion/.test(text)) {
      type = 'certificate'; category = 'Certificates';
    } else if (/internship|intern|trainee/.test(text)) {
      type = 'internship'; category = 'Internships';
    } else if (/project|app|system|platform|website|portal/.test(text)) {
      type = 'project'; category = 'Projects';
    } else if (/achievement|award|winner|medal/.test(text)) {
      type = 'achievement'; category = 'Achievements';
    } else if (/skill|certification|course|training/.test(text)) {
      type = 'skill'; category = 'Skills';
    }

    const docData = {
      title: title || fileName.replace(/\.[^/.]+$/, ''),
      type,
      category,
      description: description || 'Uploaded document',
      date: new Date().toISOString().split('T')[0],
      fileType,
      fileName,
      filePath,
      skills: [],
      institution: 'Self',
      icon: type === 'certificate' ? 'Award' :
            type === 'project' ? 'Code' :
            type === 'internship' ? 'Briefcase' :
            type === 'resume' ? 'FileText' :
            type === 'achievement' ? 'Star' :
            type === 'skill' ? 'BookOpen' : 'File',
    };

    if (useMemoryFallback) {
      docData.id = memoryStore.documents.length + 1;
      memoryStore.documents.push(docData);
      return res.status(201).json({ success: true, data: docData });
    }

    const doc = await Document.create(docData);
    res.status(201).json({ success: true, data: doc });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET  /api/timeline
exports.getTimeline = async (req, res) => {
  try {
    await ensureData();
    const docs = useMemoryFallback ? memoryStore.documents : await Document.find().lean();

    // Build timeline grouped by year
    const yearMap = {};
    docs.forEach(doc => {
      const year = doc.date ? doc.date.split('-')[0] : 'Unknown';
      if (!yearMap[year]) yearMap[year] = { year: parseInt(year) || 0, events: [] };
      yearMap[year].events.push({
        title: doc.title,
        description: doc.description,
        icon: doc.icon || 'FileText',
        date: doc.date,
      });
    });

    const timeline = Object.values(yearMap).sort((a, b) => b.year - a.year);
    res.json({ success: true, data: timeline });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET  /api/profile
exports.getProfile = async (req, res) => {
  try {
    await ensureData();

    if (useMemoryFallback) {
      return res.json({ success: true, data: {
        ...memoryStore.profile,
        totalUploads: memoryStore.documents.length,
      }});
    }

    let profile = await Profile.findOne().lean();
    if (!profile) {
      const { seedProfile } = require('../seed/seedData');
      profile = await Profile.create(seedProfile);
    }
    const totalUploads = await Document.countDocuments();
    res.json({ success: true, data: { ...profile, totalUploads } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET  /api/search?q=
exports.searchDocuments = async (req, res) => {
  try {
    await ensureData();
    const { q } = req.query;

    if (!q) {
      const docs = useMemoryFallback ? memoryStore.documents : await Document.find().lean();
      return res.json({ success: true, data: docs });
    }

    const query = q.toLowerCase();

    if (useMemoryFallback) {
      const results = memoryStore.documents.filter(d =>
        d.title?.toLowerCase().includes(query) ||
        d.category?.toLowerCase().includes(query) ||
        d.description?.toLowerCase().includes(query) ||
        d.type?.toLowerCase().includes(query) ||
        d.institution?.toLowerCase().includes(query) ||
        d.skills?.some(s => s.toLowerCase().includes(query))
      );
      return res.json({ success: true, data: results });
    }

    const results = await Document.find({
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { category: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
        { type: { $regex: query, $options: 'i' } },
        { institution: { $regex: query, $options: 'i' } },
        { skills: { $regex: query, $options: 'i' } },
      ],
    }).lean();

    res.json({ success: true, data: results });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/assistant
exports.askAssistant = async (req, res) => {
  try {
    await ensureData();
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    const docs = useMemoryFallback ? memoryStore.documents : await Document.find().lean();
    const msg = message.toLowerCase();
    let response = '';

    // Keyword-based responses (MVP — swap with Gemini API later)
    if (/skill/.test(msg)) {
      const skills = [...new Set(docs.flatMap(d => d.skills))].filter(Boolean);
      response = skills.length
        ? `You have skills in: ${skills.join(', ')}.`
        : 'No skills found in your documents.';
    } else if (/resume/.test(msg)) {
      const resume = docs.find(d => d.type === 'resume');
      response = resume
        ? `Your resume "${resume.title}" was uploaded on ${resume.date}.`
        : 'No resume found. Upload one from the Upload page.';
    } else if (/internship/.test(msg)) {
      const internships = docs.filter(d => d.type === 'internship');
      response = internships.length
        ? `You have ${internships.length} internship document(s): ${internships.map(i => i.title).join(', ')}.`
        : 'No internship documents found.';
    } else if (/certificate|certification/.test(msg)) {
      const certs = docs.filter(d => d.type === 'certificate');
      response = certs.length
        ? `You have ${certs.length} certificate(s): ${certs.map(c => c.title).join(', ')}.`
        : 'No certificates found.';
    } else if (/project/.test(msg)) {
      const projects = docs.filter(d => d.type === 'project');
      response = projects.length
        ? `You have ${projects.length} project(s): ${projects.map(p => p.title).join(', ')}.`
        : 'No projects found.';
    } else if (/total|document|upload/.test(msg)) {
      response = `You have uploaded ${docs.length} document(s) in total.`;
    } else if (/hello|hi|hey/.test(msg)) {
      response = 'Hello! I am your AI assistant. Ask me about your skills, documents, certificates, or projects.';
    } else if (/react/.test(msg)) {
      const reactDocs = docs.filter(d =>
        d.skills?.some(s => s.toLowerCase() === 'react') ||
        d.title?.toLowerCase().includes('react')
      );
      response = reactDocs.length
        ? `Found ${reactDocs.length} document(s) related to React: ${reactDocs.map(d => d.title).join(', ')}.`
        : 'No React-related documents found.';
    } else {
      response = `I have ${docs.length} documents in your account. Try asking about skills, certificates, projects, or internships.`;
    }

    res.json({ success: true, data: { message: response } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET  /api/knowledge-graph
exports.getKnowledgeGraph = async (req, res) => {
  try {
    await ensureData();
    const docs = useMemoryFallback ? memoryStore.documents : await Document.find().lean();

    const nodes = [];
    const edges = [];
    const added = new Set();

    docs.forEach(doc => {
      // Add document as a node
      if (!added.has(`doc-${doc._id || doc.id}`)) {
        nodes.push({
          id: `doc-${doc._id || doc.id}`,
          label: doc.title,
          type: doc.type || 'other',
        });
        added.add(`doc-${doc._id || doc.id}`);
      }

      // Add skills as nodes and connect them
      (doc.skills || []).forEach(skill => {
        const skillId = `skill-${skill.toLowerCase().replace(/\s+/g, '-')}`;
        if (!added.has(skillId)) {
          nodes.push({ id: skillId, label: skill, type: 'skill' });
          added.add(skillId);
        }
        edges.push({
          from: `doc-${doc._id || doc.id}`,
          to: skillId,
          label: 'uses',
        });
      });
    });

    res.json({ success: true, data: { nodes, edges } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ---- Helpers ----

function getCategoryColor(name) {
  const map = {
    Certificates: '#8B5CF6',
    Projects: '#3B82F6',
    Internships: '#10B981',
    Achievements: '#F59E0B',
    Resume: '#EF4444',
    Skills: '#06B6D4',
  };
  return map[name] || '#6B7280';
}
