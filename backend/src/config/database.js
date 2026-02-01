const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    
    // Initialize default data
    await initializeDefaultData();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const initializeDefaultData = async () => {
  const bcrypt = require('bcryptjs');
  const { Admin, PersonalInfo, Skills } = require('../models');

  try {
    // Create default admin if none exists
    const adminCount = await Admin.countDocuments();
    if (adminCount === 0) {
      const hashedPassword = await bcrypt.hash(
        process.env.ADMIN_PASSWORD || 'admin123',
        10
      );
      await Admin.create({
        username: process.env.ADMIN_USERNAME || 'admin',
        password: hashedPassword,
      });
      console.log('Default admin user created');
    }

    // Create default personal info if none exists
    const personalInfoCount = await PersonalInfo.countDocuments();
    if (personalInfoCount === 0) {
      await PersonalInfo.create({
        name: 'Charandeep Singh',
        title: 'Full-Stack Developer',
        bio: 'Building scalable web applications with MERN stack and ASP.NET Core. Passionate about clean code, intuitive UX, and solving complex problems.',
        email: 'Charandeeps48@gmail.com',
        phone: '+1 647-614-4830',
        location: 'Toronto, ON',
        availability: 'Available Immediately',
        github: 'https://github.com/charandeepsinghatgit',
        linkedin: 'https://linkedin.com/in/charandeep-singh',
      });
      console.log('Default personal info created');
    }

    // Create default skills if none exist
    const skillsCount = await Skills.countDocuments();
    if (skillsCount === 0) {
      await Skills.insertMany([
        {
          category: 'frontend',
          skills: ['HTML5', 'CSS3', 'JavaScript', 'React'],
          icon: 'Layout',
        },
        {
          category: 'backend',
          skills: ['Node.js', 'Express.js', 'ASP.NET Core (C#)', 'PHP'],
          icon: 'Server',
        },
        {
          category: 'database',
          skills: ['MongoDB', 'SQL Server', 'MySQL'],
          icon: 'Database',
        },
        {
          category: 'tools',
          skills: ['Git', 'GitHub', 'VS Code', 'WordPress', 'Figma'],
          icon: 'Code2',
        },
      ]);
      console.log('Default skills created');
    }
  } catch (error) {
    console.error('Error initializing default data:', error.message);
  }
};

module.exports = connectDB;
