const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./platform.db');

// Get all posts for the community feed
router.get('/', (req, res) => {
    const sql = `
        SELECT posts.*, users.name, users.role 
        FROM posts 
        JOIN users ON posts.user_id = users.id 
        ORDER BY created_at DESC`;
    
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Create a new post
router.post('/', (req, res) => {
    const { user_id, content } = req.body;
    const sql = `INSERT INTO posts (user_id, content) VALUES (?, ?)`;
    
    db.run(sql, [user_id, content], function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.status(201).json({ id: this.lastID, message: "Post shared!" });
    });
});

module.exports = router;