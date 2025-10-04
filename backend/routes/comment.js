import express from 'express';
import pool from '../db.js';

const router = express.Router();

// Get comments for a ticket
router.get('/:ticketId', async (req, res) => {
  try {
    const { ticketId } = req.params;
    const [rows] = await pool.query(
      'SELECT id, ticket_id, text, created_at FROM comments WHERE ticket_id = ?',
      [ticketId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch comments' });
  }
});

// Add a comment
router.post('/:ticketId', async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { text } = req.body; // ✅ match frontend
    await pool.query(
      'INSERT INTO comments (ticket_id, text) VALUES (?, ?)',
      [ticketId, text]
    );
    res.json({ message: 'Comment added' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add comment' });
  }
});

export default router;
