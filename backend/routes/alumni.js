const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./platform.db');

router.get('/', (req, res) => {
    db.all(`SELECT id, name, bio, skills, company FROM users WHERE role = 'alumni'`, (err, rows) => res.json(rows));
});

router.post('/requests', (req, res) => {
    const { student_id, alumni_id, message } = req.body;
    db.run(`INSERT INTO mentorship_requests (student_id, alumni_id, message) VALUES (?,?,?)`, [student_id, alumni_id, message], () => res.json("Sent"));
});

router.get('/requests/:alumni_id', (req, res) => {
    db.all(`SELECT mentorship_requests.*, users.name FROM mentorship_requests JOIN users ON mentorship_requests.student_id = users.id WHERE alumni_id = ? AND status = 'pending'`, [req.params.alumni_id], (err, rows) => res.json(rows));
});

router.patch('/requests/:id', (req, res) => {
    db.run(`UPDATE mentorship_requests SET status = ? WHERE id = ?`, [req.body.status, req.params.id], () => res.json("Updated"));
});

module.exports = router;