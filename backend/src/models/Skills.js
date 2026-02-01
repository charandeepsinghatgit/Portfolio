const mongoose = require('mongoose');

const skillsSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ['frontend', 'backend', 'database', 'tools'],
        message: '{VALUE} is not a valid category',
      },
      unique: true,
    },
    skills: {
      type: [String],
      default: [],
    },
    icon: {
      type: String,
      default: 'Code2',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Skills', skillsSchema);
