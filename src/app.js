const express = require('express');
const songsRouter = require('./routes/songs.routes');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

const INFO = {
  fullName: 'Munira Sagyndykova',
  group: 'SE-2536',
  variant: 7,
  resource: 'songs',
  endpoints: [
    'GET /',
    'GET /api/songs',
    'GET /api/songs/:id',
    'POST /api/songs',
    'PUT /api/songs/:id',
    'PATCH /api/songs/:id',
    'DELETE /api/songs/:id',
  ],
};

// Middleware order is important.
app.use(requestId);
app.use(logger);
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json(INFO);
});

app.use('/api/songs', songsRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
