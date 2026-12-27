const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'songs.json');
const FIELDS = ['title', 'artist', 'genre', 'durationSec'];

async function readAll() {
  try {
    const content = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(content);
  } catch (err) {
    if (err.code === 'ENOENT') {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      await fs.writeFile(DATA_FILE, '[]', 'utf8');
      return [];
    }
    throw err;
  }
}

async function writeAll(songs) {
  await fs.writeFile(DATA_FILE, JSON.stringify(songs, null, 2), 'utf8');
}

function checkField(field, value) {
  if (field === 'durationSec') {
    if (!Number.isInteger(value) || value <= 0) {
      return 'durationSec must be a positive integer';
    }
    return null;
  }

  if (typeof value !== 'string' || value.trim() === '') {
    return `${field} must be a non-empty string`;
  }
  return null;
}

function validateSong(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { errors: ['request body must be a JSON object'], data };
  }

  for (const field of FIELDS) {
    const value = body[field];

    if (value === undefined) {
      if (!partial) errors.push(`${field} is required`);
      continue;
    }

    const problem = checkField(field, value);
    if (problem) {
      errors.push(problem);
    } else {
      data[field] = typeof value === 'string' ? value.trim() : value;
    }
  }

  if (partial && !FIELDS.some((field) => Object.hasOwn(body, field))) {
    errors.push(`at least one of the fields must be sent: ${FIELDS.join(', ')}`);
  }

  return { errors, data };
}

async function findAll(artist) {
  const songs = await readAll();
  if (artist === undefined) return songs;
  return songs.filter((song) => song.artist.toLowerCase() === String(artist).toLowerCase());
}

async function findById(id) {
  const songs = await readAll();
  return songs.find((song) => song.id === id) || null;
}

async function create(body) {
  const songs = await readAll();
  const now = new Date().toISOString();
  const song = {
    id: crypto.randomUUID(),
    ...body,
    createdAt: now,
    updatedAt: now,
  };
  songs.push(song);
  await writeAll(songs);
  return song;
}

async function replace(id, body) {
  const songs = await readAll();
  const index = songs.findIndex((song) => song.id === id);
  if (index === -1) return null;

  const oldSong = songs[index];
  songs[index] = {
    id: oldSong.id,
    ...body,
    createdAt: oldSong.createdAt,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(songs);
  return songs[index];
}

async function update(id, body) {
  const songs = await readAll();
  const index = songs.findIndex((song) => song.id === id);
  if (index === -1) return null;

  songs[index] = {
    ...songs[index],
    ...body,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(songs);
  return songs[index];
}

async function remove(id) {
  const songs = await readAll();
  const index = songs.findIndex((song) => song.id === id);
  if (index === -1) return false;
  songs.splice(index, 1);
  await writeAll(songs);
  return true;
}

module.exports = {
  validateSong,
  findAll,
  findById,
  create,
  replace,
  update,
  remove,
};
