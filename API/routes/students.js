const express = require('express');
const router = express.Router();
const db = require('../database');

/**
 * @api {get} /api/students Request All Students
 * @apiName GetStudents
 * @apiGroup Students
 *
 * @apiSuccess {Object[]} students List of students.
 * @apiSuccess {Number} students.id Student ID.
 * @apiSuccess {String} students.name Student Name.
 * @apiSuccess {String} students.email Student Email.
 * @apiSuccess {String} students.course Student Enrolled Course.
 * @apiSuccess {String} students.enrollmentDate Date of Enrollment.
 * @apiSuccess {String} students.status Student Status (e.g. Active).
 */
router.get('/', (req, res) => {
    db.all("SELECT * FROM students", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ students: rows });
    });
});

/**
 * @api {get} /api/students/:id Request Student details
 * @apiName GetStudent
 * @apiGroup Students
 *
 * @apiParam {Number} id Student's unique ID.
 *
 * @apiSuccess {Object} student Student object.
 */
router.get('/:id', (req, res) => {
    const id = req.params.id;
    db.get("SELECT * FROM students WHERE id = ?", [id], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (row) {
            res.json({ student: row });
        } else {
            res.status(404).json({ message: "Student not found" });
        }
    });
});

/**
 * @api {post} /api/students Create a new Student
 * @apiName CreateStudent
 * @apiGroup Students
 *
 * @apiParam {String} name Student Name.
 * @apiParam {String} email Student Email.
 * @apiParam {String} course Student Course.
 * @apiParam {String} [status="Active"] Student Status.
 *
 * @apiSuccess {Object} student New Student data.
 */
router.post('/', (req, res) => {
    const { name, email, course, status } = req.body;
    let studentStatus = status ? status : "Active";
    const date = new Date().toISOString().split('T')[0];

    if (!name || !email || !course) {
        return res.status(400).json({ error: "Please provide name, email, and course" });
    }

    db.run("INSERT INTO students (name, email, course, enrollmentDate, status) VALUES (?, ?, ?, ?, ?)",
        [name, email, course, date, studentStatus],
        function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json({
                message: "Student created successfully",
                student: { id: this.lastID, name, email, course, enrollmentDate: date, status: studentStatus }
            });
        }
    );
});

/**
 * @api {put} /api/students/:id Update Student details
 * @apiName UpdateStudent
 * @apiGroup Students
 *
 * @apiParam {Number} id Student ID.
 * @apiParam {String} name (Optional) Student Name.
 * @apiParam {String} email (Optional) Student Email.
 * @apiParam {String} course (Optional) Student Course.
 * @apiParam {String} status (Optional) Student Status.
 *
 * @apiSuccess {String} message Success message.
 */
router.put('/:id', (req, res) => {
    const id = req.params.id;
    const { name, email, course, status } = req.body;
    
    // First verify exists
    db.get("SELECT * FROM students WHERE id = ?", [id], (err, row) => {
        if (err || !row) {
            return res.status(404).json({ error: "Student not found" });
        }
        
        const newName = name || row.name;
        const newEmail = email || row.email;
        const newCourse = course || row.course;
        const newStatus = status || row.status;

        db.run("UPDATE students SET name = ?, email = ?, course = ?, status = ? WHERE id = ?",
            [newName, newEmail, newCourse, newStatus, id],
            function(err) {
                if (err) {
                    return res.status(500).json({ error: err.message });
                }
                res.json({ message: "Student updated successfully", changes: this.changes });
            }
        );
    });
});

/**
 * @api {delete} /api/students/:id Delete a Student
 * @apiName DeleteStudent
 * @apiGroup Students
 *
 * @apiParam {Number} id Student ID.
 *
 * @apiSuccess {String} message Success message.
 */
router.delete('/:id', (req, res) => {
    const id = req.params.id;
    db.run("DELETE FROM students WHERE id = ?", [id], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes > 0) {
            res.json({ message: "Student deleted successfully" });
        } else {
            res.status(404).json({ error: "Student not found" });
        }
    });
});

module.exports = router;
