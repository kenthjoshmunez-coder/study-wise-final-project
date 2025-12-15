const express = require('express');
const router = express.Router();
const pool = require('../db');
const { authenticateToken } = require('../middleware/auth');

router.post('/', authenticateToken, async (req, res) => {
  const { title, color, notes } = req.body;
  const userId = req.user.id;
  if (!title) return res.status(400).json({ message: 'Title required' });
  try {
    const [result] = await pool.execute('INSERT INTO subjects (user_id, title, color, notes) VALUES (?, ?, ?, ?)', [userId, title, color || null, notes || null]);
    const inserted = { id: result.insertId, user_id: userId, title, color, notes };
    res.json(inserted);
  } catch (err) {
    console.error('Create subject error:', err);
    if (err.code === 'ER_NO_SUCH_TABLE') {
      return res.status(500).json({ message: 'Database tables not found. Please run database/schema.sql' });
    }
    if (err.code === 'ECONNREFUSED' || err.code === 'ER_ACCESS_DENIED_ERROR') {
      return res.status(500).json({ message: 'Database connection failed. Check your database configuration.' });
    }
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

router.get('/', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const [rows] = await pool.execute('SELECT * FROM subjects WHERE user_id = ? ORDER BY created_at DESC', [userId]);
    res.json(rows);
  } catch (err) {
    console.error('Get subjects error:', err);
    if (err.code === 'ER_NO_SUCH_TABLE') {
      return res.status(500).json({ message: 'Database tables not found. Please run database/schema.sql' });
    }
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

router.put('/:id', authenticateToken, async (req, res) => {
  const userId = req.user.id;
  const id = req.params.id;
  const { title, color, notes } = req.body;
  try {
    const [rows] = await pool.execute('SELECT * FROM subjects WHERE id = ? AND user_id = ?', [id, userId]);
    if (!rows.length) return res.status(404).json({ message: 'Subject not found' });

    await pool.execute('UPDATE subjects SET title = ?, color = ?, notes = ? WHERE id = ?', [title || rows[0].title, color !== undefined ? color : rows[0].color, notes !== undefined ? notes : rows[0].notes, id]);
    const [updated] = await pool.execute('SELECT * FROM subjects WHERE id = ?', [id]);
    res.json(updated[0]);
  } catch (err) {
    console.error('Update subject error:', err);
    if (err.code === 'ER_NO_SUCH_TABLE') {
      return res.status(500).json({ message: 'Database tables not found. Please run database/schema.sql' });
    }
    if (err.code === 'ECONNREFUSED' || err.code === 'ER_ACCESS_DENIED_ERROR') {
      return res.status(500).json({ message: 'Database connection failed. Check your database configuration.' });
    }
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

router.delete('/:id', authenticateToken, async (req, res) => {
  const userId = req.user.id;
  const id = req.params.id;
  try {
    const [rows] = await pool.execute('SELECT * FROM subjects WHERE id = ? AND user_id = ?', [id, userId]);
    if (!rows.length) return res.status(404).json({ message: 'Subject not found' });
    await pool.execute('DELETE FROM subjects WHERE id = ?', [id]);
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
