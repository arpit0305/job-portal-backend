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

app.get('/jobs/:id', (req, res) => {
  res.status(200).json({ id: req.params.id, title: 'Placeholder' });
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