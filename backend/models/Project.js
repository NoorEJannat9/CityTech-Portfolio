const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title:        { type: String, required: true, trim: true },
    description:  { type: String, required: true },
    category:     { type: String, required: true, enum: ['Web Development', 'UI/UX Design', 'Software Development', 'SEO', 'Digital Marketing', 'Other'] },
    technologies: [{ type: String }],
    image:        { type: String, default: '' },
    liveUrl:      { type: String, default: '' },
    githubUrl:    { type: String, default: '' },
    featured:     { type: Boolean, default: false },
    completedAt:  { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);
