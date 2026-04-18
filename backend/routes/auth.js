const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./platform.db');
const SECRET = "secret_key_123";

router.post('/register', async (req, res) => {
    try {
        const { name, email, password, role, bio, skills, company } = req.body;
        const hash = await bcrypt.hash(password, 10);

        db.run(`INSERT INTO users (name, email, password, role, bio, skills, company) VALUES (?,?,?,?,?,?,?)`, 
        [name, email, hash, role, bio, skills, company], (err) => {
            if (err) {
                console.error("DATABASE ERROR:", err.message); // <--- LOOK AT YOUR TERMINAL FOR THIS
                return res.status(400).json({ error: err.message }); 
            }
            res.json({ message: "Success" });
        });
    } catch (error) {
        res.status(500).json({ error: "Server Error" });
    }
});

router.post('/login', (req, res) => {
    const { email, password } = req.body;
    db.get(`SELECT * FROM users WHERE email = ?`, [email], async (err, user) => {
        if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json("Error");
        const token = jwt.sign({ id: user.id, role: user.role }, SECRET);
        res.json({ token, role: user.role, id: user.id, name: user.name });
    });
});

// GET current user profile details
router.get('/profile/:id', (req, res) => {
    db.get(`SELECT id, name, email, role, bio, skills, company FROM users WHERE id = ?`, [req.params.id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ error: "User not found" });
        res.json(row);
    });
});

// UPDATE user profile
router.patch('/profile/:id', (req, res) => {
    const { name, bio, skills, company } = req.body;
    const sql = `UPDATE users SET name = ?, bio = ?, skills = ?, company = ? WHERE id = ?`;
    
    db.run(sql, [name, bio, skills, company, req.params.id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Profile updated successfully" });
    });
});

module.exports = router;