const mongoose = require('mongoose');

const statsSchema = new mongoose.Schema(
  {
    projectsCompleted:  { type: Number, default: 0 },
    clientSatisfaction: { type: Number, default: 98 },
    yearsExperience:    { type: Number, default: 0 },
    happyClients:       { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Stats', statsSchema);
