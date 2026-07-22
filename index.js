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
  const { getDB } = require('./db');
  const db = getDB();

  db.all('SELECT * FROM jobs ORDER BY created_at DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error: ' + err.message });
    }
    res.status(200).json(rows || []);
  });
});

app.get('/jobs/:id', (req, res) => {
  const { getDB } = require('./db');
  const db = getDB();
  const { id } = req.params;

  db.get('SELECT * FROM jobs WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Database error: ' + err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Job not found' });
    }
    res.status(200).json(row);
  });
});

app.post('/jobs', (req, res) => {
  const { title, company, url, description, location, job_type } = req.body;

  // Validation
  if (!title || !company || !url) {
    return res.status(400).json({ 
      error: 'Missing required fields: title, company, url' 
    });
  }

  // Insert into database
  const { getDB } = require('./db');
  const db = getDB();
  
  const query = `
    INSERT INTO jobs (title, company, url, description, location, job_type)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  
  db.run(query, [title, company, url, description || null, location || null, job_type || null], 
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Database error: ' + err.message });
      }
      
      // Return the newly inserted job
      res.status(201).json({
        id: this.lastID,
        title,
        company,
        url,
        description: description || null,
        location: location || null,
        job_type: job_type || null,
        created_at: new Date().toISOString()
      });
    }
  );
});

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.stack);
  res.status(500).json({ error: 'Internal server error' });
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