const songsModel = require('../models/songs.model');

function validateSong({ partial = false } = {}) {
  return function validationMiddleware(req, res, next) {
    const { errors, data } = songsModel.validateSong(req.body, { partial });

    if (errors.length > 0) {
      return res.status(400).json({
        error: {
          status: 400,
          message: 'Validation failed',
          details: errors,
        },
      });
    }

    req.validatedBody = data;
    return next();
  };
}

module.exports = validateSong;
