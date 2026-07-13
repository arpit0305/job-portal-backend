const express = require('express');
const cors = require('cors');
const { initDB } = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).send('Server running');
});

app.get('/jobs', (req, res) => {
  const jobs = [
    { id: 1, title: 'Senior React Developer', company: 'Acme Corp', location: 'Remote' },
    { id: 2, title: 'Full Stack Engineer', company: 'TechStart', location: 'San Francisco' },
    { id: 3, title: 'Backend Engineer', company: 'DataFlow', location: 'New York' }
  ];
  res.status(200).json(jobs);
});

// Start server with database initialization
const startServer = async () => {
  try {
    await initDB();
    app.listen(5000, () => {
      console.log('Server listening on port 5000');
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

startServer();