const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
    },
    impact: {
      type: String,
      required: [true, 'Project impact is required'],
    },
    tech: {
      type: [String],
      default: [],
    },
    liveUrl: {
      type: String,
      default: '#',
    },
    githubUrl: {
      type: String,
      required: [true, 'GitHub URL is required'],
    },
    highlights: {
      type: [String],
      default: [],
    },
    order: {
      type: Number,
      default: 0,
    },
    featured: {
      type: Boolean,
      default: true,
    },
    imageUrl: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

// Index for better query performance
projectSchema.index({ order: 1, createdAt: -1 });
projectSchema.index({ featured: 1 });

module.exports = mongoose.model('Project', projectSchema);
