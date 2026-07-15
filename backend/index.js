const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MySQL
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.log('Database connection failed:', err);
        return;
    }
    console.log('Connected to MySQL!');
});

// GET all employees
app.get('/employees', (req, res) => {
    db.query('SELECT * FROM employees', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// POST add employee
app.post('/employees', (req, res) => {
    const { name, email, department, position, salary } = req.body;
    console.log('Received data:', req.body);
    db.query(
        'INSERT INTO employees (name, email, department, position, salary) VALUES (?, ?, ?, ?, ?)',
        [name, email, department, position, salary],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Employee added!', id: result.insertId });
        }
    );
});

// PUT update employee
app.put('/employees/:id', (req, res) => {
    const { name, email, department, position, salary } = req.body;
    db.query(
        'UPDATE employees SET name=?, email=?, department=?, position=?, salary=? WHERE id=?',
        [name, email, department, position, salary, req.params.id],
        (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Employee updated!' });
        }
    );
});

// DELETE employee
app.delete('/employees/:id', (req, res) => {
    db.query(
        'DELETE FROM employees WHERE id=?',
        [req.params.id],
        (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Employee deleted!' });
        }
    );
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});
