const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./platform.db');

// Get all available jobs
router.get('/', (req, res) => {
    const sql = `SELECT * FROM jobs ORDER BY created_at DESC`;
    
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Create a new job listing (Only for Alumni)
router.post('/', (req, res) => {
    const { posted_by_id, title, company, location, description, apply_link } = req.body;
    const sql = `INSERT INTO jobs (posted_by_id, title, company, location, description, apply_link) 
                 VALUES (?, ?, ?, ?, ?, ?)`;
    
    db.run(sql, [posted_by_id, title, company, location, description, apply_link], function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.status(201).json({ id: this.lastID, message: "Job posted!" });
    });
});

// DELETE a job
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const { userId } = req.query; // Send userId as a query param for security check

    db.run(`DELETE FROM jobs WHERE id = ? AND posted_by_id = ?`, [id, userId], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) return res.status(403).json({ error: "Unauthorized or job not found" });
        res.json({ message: "Job deleted successfully" });
    });
});

// UPDATE a job
router.patch('/:id', (req, res) => {
    const { id } = req.params;
    const { title, company, location, description, apply_link, userId } = req.body;

    const sql = `UPDATE jobs SET title=?, company=?, location=?, description=?, apply_link=? 
                 WHERE id=? AND posted_by_id=?`;
    
    db.run(sql, [title, company, location, description, apply_link, id, userId], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) return res.status(403).json({ error: "Unauthorized" });
        res.json({ message: "Job updated successfully" });
    });
});

module.exports = router;