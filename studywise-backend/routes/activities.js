const express = require('express');
const router = express.Router();
const pool = require('../db');
const { authenticateToken } = require('../middleware/auth');

router.post('/', authenticateToken, async (req, res) => {
  const { title, description, duration_minutes, activity_date, subject_id } = req.body;
  const userId = req.user.id;
  if (!title) return res.status(400).json({ message: 'Title required' });
  try {
    const [result] = await pool.execute(
      'INSERT INTO activities (user_id, subject_id, title, description, duration_minutes, activity_date) VALUES (?, ?, ?, ?, ?, ?)',
      [userId, subject_id || null, title, description || null, duration_minutes || null, activity_date || new Date()]
    );
    const inserted = { 
      id: result.insertId, 
      user_id: userId, 
      subject_id, 
      title, 
      description, 
      duration_minutes, 
      activity_date: activity_date || new Date() 
    };
    res.json(inserted);
  } catch (err) {
    console.error('Create activity error:', err);
    if (err.code === 'ER_NO_SUCH_TABLE') {
      return res.status(500).json({ message: 'Activities table not found. Please run: mysql -u root -p < database/schema.sql' });
    }
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

router.get('/', authenticateToken, async (req, res) => {
  const userId = req.user.id;
  const subjectId = req.query.subject_id;
  const limit = req.query.limit ? parseInt(req.query.limit) : 50;
  try {
    let query = 'SELECT * FROM activities WHERE user_id = ?';
    const params = [userId];
    if (subjectId) { 
      query += ' AND subject_id = ?'; 
      params.push(subjectId); 
    }
    query += ' ORDER BY activity_date DESC LIMIT ?';
    params.push(limit);
    const [rows] = await pool.execute(query, params);
    res.json(rows);
  } catch (err) {
    console.error('Get activities error:', err);
    if (err.code === 'ER_NO_SUCH_TABLE') {
      // Activities table doesn't exist yet - return empty array instead of error
      return res.json([]);
    }
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

// Get single activity
router.get('/:id', authenticateToken, async (req, res) => {
  const userId = req.user.id;
  const id = req.params.id;
  try {
    const [rows] = await pool.execute('SELECT * FROM activities WHERE id = ? AND user_id = ?', [id, userId]);
    if (!rows.length) return res.status(404).json({ message: 'Activity not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error('Get activity error:', err);
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

// Update activity
router.put('/:id', authenticateToken, async (req, res) => {
  const userId = req.user.id;
  const id = req.params.id;
  const { title, description, duration_minutes, activity_date, subject_id } = req.body;
  try {
    const [rows] = await pool.execute('SELECT * FROM activities WHERE id = ? AND user_id = ?', [id, userId]);
    if (!rows.length) return res.status(404).json({ message: 'Activity not found' });

    await pool.execute(
      'UPDATE activities SET title=?, description=?, duration_minutes=?, activity_date=?, subject_id=? WHERE id=?',
      [
        title !== undefined ? title : rows[0].title,
        description !== undefined ? description : rows[0].description,
        duration_minutes !== undefined ? duration_minutes : rows[0].duration_minutes,
        activity_date !== undefined ? activity_date : rows[0].activity_date,
        subject_id !== undefined ? subject_id : rows[0].subject_id,
        id
      ]
    );
    const [updated] = await pool.execute('SELECT * FROM activities WHERE id = ?', [id]);
    res.json(updated[0]);
  } catch (err) {
    console.error('Update activity error:', err);
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

// Delete activity
router.delete('/:id', authenticateToken, async (req, res) => {
  const userId = req.user.id;
  const id = req.params.id;
  try {
    const [rows] = await pool.execute('SELECT * FROM activities WHERE id = ? AND user_id = ?', [id, userId]);
    if (!rows.length) return res.status(404).json({ message: 'Activity not found' });
    await pool.execute('DELETE FROM activities WHERE id = ?', [id]);
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error('Delete activity error:', err);
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

module.exports = router;

