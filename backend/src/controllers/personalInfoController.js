const { PersonalInfo } = require('../models');

/**
 * Personal Info Controller
 * Handles personal information operations
 */

exports.getPersonalInfo = async (req, res, next) => {
  try {
    const info = await PersonalInfo.findOne().select('-__v');

    res.json({
      success: true,
      data: info,
    });
  } catch (error) {
    next(error);
  }
};

exports.updatePersonalInfo = async (req, res, next) => {
  try {
    let info = await PersonalInfo.findOne();

    if (!info) {
      info = await PersonalInfo.create(req.body);
    } else {
      info = await PersonalInfo.findByIdAndUpdate(
        info._id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      ).select('-__v');
    }

    res.json({
      success: true,
      data: info,
    });
  } catch (error) {
    next(error);
  }
};
