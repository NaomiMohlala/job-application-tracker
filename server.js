const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'job_tracker'
});

db.connect(function(err) {
    if (err) {
        console.error('Database connection failed:', err);
        return;
    }
    console.log('Connected to MySQL database!');
});

// GET all applications
app.get('/applications', function(req, res) {
    db.query('SELECT * FROM applications ORDER BY created_at DESC', function(err, results) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(results);
    });
});

// POST add new application
app.post('/applications', function(req, res) {
    const { company, position, date_applied, status } = req.body;
    const sql = 'INSERT INTO applications (company, position, date_applied, status) VALUES (?, ?, ?, ?)';
    db.query(sql, [company, position, date_applied, status], function(err, result) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ id: result.insertId, company, position, date_applied, status });
    });
});

// PUT update application
app.put('/applications/:id', function(req, res) {
    const { company, position, date_applied, status } = req.body;
    const sql = 'UPDATE applications SET company=?, position=?, date_applied=?, status=? WHERE id=?';
    db.query(sql, [company, position, date_applied, status, req.params.id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ message: 'Application updated successfully' });
    });
});

// DELETE application
app.delete('/applications/:id', function(req, res) {
    db.query('DELETE FROM applications WHERE id=?', [req.params.id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ message: 'Application deleted successfully' });
    });
});

// Start server
app.listen(3000, function() {
    console.log('Server running on http://localhost:3000');
});