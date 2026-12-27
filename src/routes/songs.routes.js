const express = require('express');
const controller = require('../controllers/songs.controller');
const validateSong = require('../middleware/validate');

const router = express.Router();

router
  .route('/')
  .get(controller.listSongs)
  .post(validateSong(), controller.createSong)
  .all((req, res) => {
    res.set('Allow', 'GET, POST').status(405).json({
      error: { status: 405, message: 'Method not allowed' },
    });
  });

router
  .route('/:id')
  .get(controller.getSong)
  .put(validateSong(), controller.replaceSong)
  .patch(validateSong({ partial: true }), controller.updateSong)
  .delete(controller.deleteSong)
  .all((req, res) => {
    res.set('Allow', 'GET, PUT, PATCH, DELETE').status(405).json({
      error: { status: 405, message: 'Method not allowed' },
    });
  });

module.exports = router;
