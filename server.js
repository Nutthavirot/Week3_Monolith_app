// server.js
// Task Board - Monolithic Application
// ENGSE207 Software Architecture - Week 3 Lab

// ========================================
// PART 1: IMPORT DEPENDENCIES
// ========================================

const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');


// ========================================
// PART 2: INITIALIZE APPLICATION
// ========================================

const app = express();
const PORT = 3000;


// ========================================
// PART 3: MIDDLEWARE CONFIGURATION
// ========================================

app.use(express.json()); // parse JSON bodies
app.use(express.static(path.join(__dirname, 'public'))); // serve static files


// ========================================
// PART 4: DATABASE CONNECTION
// ========================================

const DB_DIR = path.join(__dirname, 'database');
const DB_FILE = path.join(DB_DIR, 'tasks.db');

// Ensure database directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

const db = new sqlite3.Database(DB_FILE, (err) => {
  if (err) {
    console.error('Error connecting to database:', err.message);
    process.exit(1);
  }
  console.log('✅ Connected to SQLite database:', DB_FILE);
});

// Initialize table if not exists (simple migration)
const initSql = `
CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'TODO',
  priority TEXT,
  created_at DATETIME DEFAULT (datetime('now','localtime')),
  updated_at DATETIME
);
`;

db.run(initSql, (err) => {
  if (err) console.error('Error creating tasks table:', err.message);
});


// ========================================
// PART 5: API ROUTES - GET ALL TASKS
// ========================================

app.get('/api/tasks', (req, res) => {
  const sql = 'SELECT * FROM tasks ORDER BY created_at DESC';
  db.all(sql, [], (err, rows) => {
    if (err) {
      console.error('Error fetching tasks:', err.message);
      return res.status(500).json({ error: 'Failed to fetch tasks' });
    }
    res.json({ tasks: rows });
  });
});


// ========================================
// PART 6: API ROUTES - GET SINGLE TASK
// ========================================

app.get('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!id) return res.status(400).json({ error: 'Invalid task id' });

  const sql = 'SELECT * FROM tasks WHERE id = ?';
  db.get(sql, [id], (err, row) => {
    if (err) {
      console.error('Error fetching task:', err.message);
      return res.status(500).json({ error: 'Failed to fetch task' });
    }
    if (!row) return res.status(404).json({ error: 'Task not found' });
    res.json({ task: row });
  });
});


// ========================================
// PART 7: API ROUTES - CREATE TASK
// ========================================

app.post('/api/tasks', (req, res) => {
  const { title, description = null, priority = null } = req.body;
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }

  const sql = `INSERT INTO tasks (title, description, status, priority) VALUES (?, ?, 'TODO', ?)`;
  db.run(sql, [title.trim(), description, priority], function (err) {
    if (err) {
      console.error('Error creating task:', err.message);
      return res.status(500).json({ error: 'Failed to create task' });
    }
    const newId = this.lastID;
    db.get('SELECT * FROM tasks WHERE id = ?', [newId], (err2, row) => {
      if (err2) {
        console.error('Error fetching newly created task:', err2.message);
        return res.status(500).json({ error: 'Task created but failed to retrieve' });
      }
      res.status(201).json({ task: row });
    });
  });
});


// ========================================
// PART 8: API ROUTES - UPDATE TASK
// ========================================

app.put('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!id) return res.status(400).json({ error: 'Invalid task id' });

  const { title, description, status, priority } = req.body;
  const updates = [];
  const values = [];

  if (title !== undefined) {
    if (title === null || title.toString().trim() === '') {
      return res.status(400).json({ error: 'Title cannot be empty' });
    }
    updates.push('title = ?');
    values.push(title.trim());
  }
  if (description !== undefined) {
    updates.push('description = ?');
    values.push(description);
  }
  if (status !== undefined) {
    const validStatuses = ['TODO', 'IN_PROGRESS', 'DONE'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    updates.push('status = ?');
    values.push(status);
  }
  if (priority !== undefined) {
    updates.push('priority = ?');
    values.push(priority);
  }

  if (updates.length === 0) {
    return res.status(400).json({ error: 'No fields provided to update' });
  }

  updates.push('updated_at = datetime(\'now\', \'localtime\')');

  const sql = `UPDATE tasks SET ${updates.join(', ')} WHERE id = ?`;
  values.push(id);

  db.run(sql, values, function (err) {
    if (err) {
      console.error('Error updating task:', err.message);
      return res.status(500).json({ error: 'Failed to update task' });
    }
    if (this.changes === 0) return res.status(404).json({ error: 'Task not found' });

    db.get('SELECT * FROM tasks WHERE id = ?', [id], (err2, row) => {
      if (err2) {
        console.error('Error fetching updated task:', err2.message);
        return res.status(500).json({ error: 'Task updated but failed to retrieve' });
      }
      res.json({ task: row });
    });
  });
});


// ========================================
// PART 9: API ROUTES - DELETE TASK
// ========================================

app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!id) return res.status(400).json({ error: 'Invalid task id' });

  db.run('DELETE FROM tasks WHERE id = ?', [id], function (err) {
    if (err) {
      console.error('Error deleting task:', err.message);
      return res.status(500).json({ error: 'Failed to delete task' });
    }
    if (this.changes === 0) return res.status(404).json({ error: 'Task not found' });
    res.json({ success: true });
  });
});


// ========================================
// PART 10: API ROUTES - UPDATE STATUS
// ========================================

app.patch('/api/tasks/:id/status', (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;
  if (!id) return res.status(400).json({ error: 'Invalid task id' });

  const validStatuses = ['TODO', 'IN_PROGRESS', 'DONE'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status. Must be TODO, IN_PROGRESS, or DONE' });
  }

  const sql = `UPDATE tasks SET status = ?, updated_at = datetime('now','localtime') WHERE id = ?`;
  db.run(sql, [status, id], function (err) {
    if (err) {
      console.error('Error updating status:', err.message);
      return res.status(500).json({ error: 'Failed to update status' });
    }
    if (this.changes === 0) return res.status(404).json({ error: 'Task not found' });

    db.get('SELECT * FROM tasks WHERE id = ?', [id], (err2, row) => {
      if (err2) {
        console.error('Error fetching task after status update:', err2.message);
        return res.status(500).json({ error: 'Status updated but failed to retrieve task' });
      }
      res.json({ task: row });
    });
  });
});


// ========================================
// PART 11: SERVE FRONTEND
// ========================================

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// ========================================
// PART 12: START SERVER
// ========================================

const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log('📝 Task Board application started');
  console.log('📊 Architecture: Monolithic (All-in-one)');
});


// ========================================
// PART 13: GRACEFUL SHUTDOWN (BONUS)
// ========================================

process.on('SIGINT', () => {
  console.log('\nReceived SIGINT. Shutting down...');
  server.close(() => {
    db.close((err) => {
      if (err) console.error('Error closing database:', err.message);
      else console.log('✅ Database connection closed');
      process.exit(0);
    });
  });
});

// Also handle uncaught exceptions to avoid dangling DB connections
process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});
