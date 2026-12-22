const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db');

const app = express();

console.log("SERVER FILE LOADED");

const studentRoutes = require('./routes/studentRoutes');

app.use(cors());
app.use(express.json());
app.use('/api/students', studentRoutes);

console.log("Student routes registered successfully!");

// Home route
app.get('/', (req, res) => {
    res.send('Campus Connect API is running!');
});

// Test database connection
app.get('/test-db', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT 1 AS result');

        res.status(200).json({
            message: 'MySQL connected successfully!',
            data: rows
        });
    } catch (error) {
        res.status(500).json({
            message: 'Database connection failed',
            error: error.message
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});