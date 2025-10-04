import express from 'express';
import pool from '../db.js';
const router = express.Router();

// Get all tickets
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM tickets ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Create a ticket
router.post('/', async (req, res) => {
  const { title, description, slaDeadline } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO tickets (title, description, sla_deadline, status) VALUES (?, ?, ?, ?)',
      [title, description, slaDeadline, 'Open']
    );
    const [ticket] = await pool.query('SELECT * FROM tickets WHERE id = ?', [result.insertId]);
    res.json(ticket[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

export default router;
