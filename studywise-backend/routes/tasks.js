const express = require('express');
const router = express.Router();
const pool = require('../db');
const { authenticateToken } = require('../middleware/auth');

router.post('/', authenticateToken, async (req, res) => {
  const { title, description, due_date, status, subject_id } = req.body;
  const userId = req.user.id;
  if (!title) return res.status(400).json({ message: 'Title required' });
  try {
    const [result] = await pool.execute(
      'INSERT INTO tasks (user_id, subject_id, title, description, due_date, status) VALUES (?, ?, ?, ?, ?, ?)',
      [userId, subject_id || null, title, description || null, due_date || null, status || 'todo']
    );
    const inserted = { id: result.insertId, user_id: userId, subject_id, title, description, due_date, status };
    res.json(inserted);
  } catch (err) {
    console.error('Create task error:', err);
    if (err.code === 'ER_NO_SUCH_TABLE') {
      return res.status(500).json({ message: 'Database tables not found. Please run database/schema.sql' });
    }
    if (err.code === 'ECONNREFUSED' || err.code === 'ER_ACCESS_DENIED_ERROR') {
      return res.status(500).json({ message: 'Database connection failed. Check your database configuration.' });
    }
    if (err.code === 'ER_BAD_FIELD_ERROR') {
      return res.status(500).json({ message: 'Database schema mismatch. Please run database/schema.sql' });
    }
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

router.get('/', authenticateToken, async (req, res) => {
  const userId = req.user.id;
  const subjectId = req.query.subject_id;
  try {
    let query = 'SELECT * FROM tasks WHERE user_id = ?';
    const params = [userId];
    if (subjectId) { query += ' AND subject_id = ?'; params.push(subjectId); }
    query += ' ORDER BY due_date IS NULL, due_date ASC';
    const [rows] = await pool.execute(query, params);
    res.json(rows);
  } catch (err) {
    console.error('Get tasks error:', err);
    if (err.code === 'ER_NO_SUCH_TABLE') {
      return res.status(500).json({ message: 'Database tables not found. Please run database/schema.sql' });
    }
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

router.put('/:id', authenticateToken, async (req, res) => {
  const userId = req.user.id;
  const id = req.params.id;
  const { title, description, due_date, status, subject_id } = req.body;
  try {
    const [rows] = await pool.execute('SELECT * FROM tasks WHERE id = ? AND user_id = ?', [id, userId]);
    if (!rows.length) return res.status(404).json({ message: 'Task not found' });
    
    await pool.execute('UPDATE tasks SET title=?, description=?, due_date=?, status=?, subject_id=? WHERE id=?',
      [
        title !== undefined ? title : rows[0].title,
        description !== undefined ? description : rows[0].description,
        due_date !== undefined ? due_date : rows[0].due_date,
        status !== undefined ? status : rows[0].status,
        subject_id !== undefined ? subject_id : rows[0].subject_id,
        id
      ]);
    const [updated] = await pool.execute('SELECT * FROM tasks WHERE id = ?', [id]);
    res.json(updated[0]);
  } catch (err) {
    console.error('Update task error:', err);
    if (err.code === 'ER_NO_SUCH_TABLE') {
      return res.status(500).json({ message: 'Database tables not found. Please run database/schema.sql' });
    }
    if (err.code === 'ECONNREFUSED' || err.code === 'ER_ACCESS_DENIED_ERROR') {
      return res.status(500).json({ message: 'Database connection failed. Check your database configuration.' });
    }
    if (err.code === 'ER_BAD_FIELD_ERROR') {
      return res.status(500).json({ message: 'Database schema mismatch. Please run database/schema.sql' });
    }
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

router.delete('/:id', authenticateToken, async (req, res) => {
  const userId = req.user.id;
  const id = req.params.id;
  try {
    const [rows] = await pool.execute('SELECT * FROM tasks WHERE id = ? AND user_id = ?', [id, userId]);
    if (!rows.length) return res.status(404).json({ message: 'Task not found' });
    await pool.execute('DELETE FROM tasks WHERE id = ?', [id]);
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
