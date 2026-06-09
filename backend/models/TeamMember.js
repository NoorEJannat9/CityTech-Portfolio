const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema(
  {
    name:   { type: String, required: true, trim: true },
    role:   { type: String, required: true },
    bio:    { type: String, default: '' },
    image:  { type: String, default: '' },
    skills: [{ type: String }],
    order:  { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('TeamMember', teamSchema);
