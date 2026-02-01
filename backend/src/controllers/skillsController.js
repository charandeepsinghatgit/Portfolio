const { Skills } = require('../models');

/**
 * Skills Controller
 * Handles skills operations
 */

exports.getAllSkills = async (req, res, next) => {
  try {
    const skills = await Skills.find()
      .sort({ category: 1 })
      .select('-__v');

    res.json({
      success: true,
      count: skills.length,
      data: skills,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateSkills = async (req, res, next) => {
  try {
    const { skills } = req.body;

    const skillsDoc = await Skills.findOneAndUpdate(
      { category: req.params.category },
      { skills },
      {
        new: true,
        runValidators: true,
      }
    ).select('-__v');

    if (!skillsDoc) {
      return res.status(404).json({
        success: false,
        message: 'Skills category not found',
      });
    }

    res.json({
      success: true,
      data: skillsDoc,
    });
  } catch (error) {
    next(error);
  }
};
