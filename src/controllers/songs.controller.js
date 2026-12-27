const songsModel = require('../models/songs.model');

async function listSongs(req, res) {
  const songs = await songsModel.findAll(req.query.artist);
  res.status(200).json({ count: songs.length, data: songs });
}

async function getSong(req, res) {
  const song = await songsModel.findById(req.params.id);
  if (!song) {
    return res.status(404).json({ error: { status: 404, message: 'Song not found' } });
  }
  return res.status(200).json({ data: song });
}

async function createSong(req, res) {
  const song = await songsModel.create(req.validatedBody);
  return res
    .location(`/api/songs/${song.id}`)
    .status(201)
    .json({ data: song });
}

async function replaceSong(req, res) {
  const song = await songsModel.replace(req.params.id, req.validatedBody);
  if (!song) {
    return res.status(404).json({ error: { status: 404, message: 'Song not found' } });
  }
  return res.status(200).json({ data: song });
}

async function updateSong(req, res) {
  const song = await songsModel.update(req.params.id, req.validatedBody);
  if (!song) {
    return res.status(404).json({ error: { status: 404, message: 'Song not found' } });
  }
  return res.status(200).json({ data: song });
}

async function deleteSong(req, res) {
  const deleted = await songsModel.remove(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: { status: 404, message: 'Song not found' } });
  }
  return res.status(204).end();
}

module.exports = {
  listSongs,
  getSong,
  createSong,
  replaceSong,
  updateSong,
  deleteSong,
};
