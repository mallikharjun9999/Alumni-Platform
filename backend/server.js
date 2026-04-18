const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

// Import Modular Routes
const authRoutes = require('./routes/auth');
const alumniRoutes = require('./routes/alumni');
const postRoutes = require('./routes/posts');
const jobRoutes = require('./routes/jobs');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// --- Database Configuration ---

// Both platform.db and schema.sql are in the same folder as this file
const dbPath = path.join(__dirname, 'platform.db');
const schemaPath = path.join(__dirname, 'schema.sql');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) console.error("❌ Database connection error:", err.message);
    else console.log("✅ Connected to SQLite3 database.");
});

// Run Schema on Startup
if (fs.existsSync(schemaPath)) {
    const schema = fs.readFileSync(schemaPath, 'utf8');
    db.exec(schema, (err) => {
        if (err) console.error("❌ Schema execution error:", err.message);
        else console.log("🚀 Database tables initialized/verified.");
    });
} else {
    console.error("⚠️ Error: schema.sql not found at " + schemaPath);
}

// --- Routes ---
app.use('/api/auth', authRoutes);     
app.use('/api/alumni', alumniRoutes); 
app.use('/api/posts', postRoutes);   
app.use('/api/jobs', jobRoutes);     

// Root API check
app.get('/', (req, res) => res.send("Alumni Platform API is live."));

// Start Server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});