const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'db', 'jobs.db');
const SCHEMA_PATH = path.join(__dirname, 'db', 'schema.sql');

let db;

// Initialize database and create tables
const initDB = () => {
  return new Promise((resolve, reject) => {
    db = new sqlite3.Database(DB_PATH, (err) => {
      if (err) {
        console.error('Error opening database:', err);
        reject(err);
      } else {
        console.log('Connected to SQLite database at:', DB_PATH);
        
        // Read and execute schema
        const schema = fs.readFileSync(SCHEMA_PATH, 'utf8');
        db.exec(schema, (err) => {
          if (err) {
            console.error('Error running schema:', err);
            reject(err);
          } else {
            console.log('Database schema initialized');
            resolve(db);
          }
        });
      }
    });
  });
};

// Get database instance
const getDB = () => {
  if (!db) {
    throw new Error('Database not initialized. Call initDB() first.');
  }
  return db;
};

// Close database
const closeDB = () => {
  return new Promise((resolve, reject) => {
    if (db) {
      db.close((err) => {
        if (err) reject(err);
        else {
          console.log('Database closed');
          resolve();
        }
      });
    } else {
      resolve();
    }
  });
};

module.exports = {
  initDB,
  getDB,
  closeDB,
};