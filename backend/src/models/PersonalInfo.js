const mongoose = require('mongoose');

const personalInfoSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      default: 'Charandeep Singh',
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      default: 'Full-Stack Developer',
    },
    bio: {
      type: String,
      required: [true, 'Bio is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      default: '',
    },
    location: {
      type: String,
      default: 'Toronto, ON',
    },
    availability: {
      type: String,
      default: 'Available Immediately',
    },
    github: {
      type: String,
      default: '',
    },
    linkedin: {
      type: String,
      default: '',
    },
    resumeUrl: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('PersonalInfo', personalInfoSchema);
