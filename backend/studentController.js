
const db = require('../config/db');

// POST - Register a new student
const registerStudent = async (req, res) => {
    try {
        const { name, email, phone, department, year, status } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: 'Name and email are required'
            });
        }

        const sql = `
            INSERT INTO students
            (name, email, phone, department, year, status)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        const [result] = await db.execute(sql, [
            name, email, phone, department, year, status || 'Active'
        ]);

        res.status(201).json({
            message: 'Student registered successfully!',
            studentId: result.insertId
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error registering student',
            error: error.message
        });
    }
};

// GET - Fetch all students
const getAllStudents = async (req, res) => {
    try {
        const sql = 'SELECT * FROM students ORDER BY id DESC';

        const [students] = await db.execute(sql);

        res.status(200).json({
            message: 'Students fetched successfully!',
            totalStudents: students.length,
            students: students
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching students',
            error: error.message
        });
    }
};


// PUT - Update student details
const updateStudent = async (req, res) => {
    try {

         console.log("PUT REQUEST BODY:", req.body);
        console.log("PUT REQUEST HEADERS:", req.headers);
        
        const { id } = req.params;
        const { name, email, phone, department, year, status } = req.body || {};

        if (!name || !email) {
            return res.status(400).json({
                message: 'Name and email are required'
            });
        }

        const sql = `
            UPDATE students
            SET name = ?, email = ?, phone = ?,
                department = ?, year = ?, status = ?
            WHERE id = ?
        `;

        const [result] = await db.execute(sql, [
            name, email, phone, department, year, status, id
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student updated successfully!',
            studentId: id
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error updating student',
            error: error.message
        });
    }
};

const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;

        const sql = 'DELETE FROM students WHERE id = ?';

        const [result] = await db.execute(sql, [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted successfully!',
            studentId: id
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error deleting student',
            error: error.message
        });
    }
};


module.exports = {
    registerStudent,
    getAllStudents,
    updateStudent,
    deleteStudent
};
