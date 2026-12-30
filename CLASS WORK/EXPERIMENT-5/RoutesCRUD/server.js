
const express = require('express');

const app = express();

app.use(express.json());

// Sample data
let students = [
    { id: 1, name: 'Pari', course: 'CSE' },
    { id: 2, name: 'Aarav', course: 'IT' }
];

// GET - Display all students
app.get('/students', (req, res) => {
    res.json(students);
});

// POST - Add a student
app.post('/students', (req, res) => {
    const student = {
        id: Date.now(),
        name: req.body.name,
        course: req.body.course
    };

    students.push(student);

    res.status(201).json({
        message: 'Student added successfully',
        student: student
    });
});

// PUT - Update a student
app.put('/students/:id', (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: 'Student not found'
        });
    }

    student.name = req.body.name;
    student.course = req.body.course;

    res.json({
        message: 'Student updated successfully',
        student: student
    });
});

// DELETE - Delete a student
app.delete('/students/:id', (req, res) => {
    const id = Number(req.params.id);

    const exists = students.some(s => s.id === id);

    if (!exists) {
        return res.status(404).json({
            message: 'Student not found'
        });
    }

    students = students.filter(s => s.id !== id);

    res.json({
        message: 'Student deleted successfully'
    });
});

// Start server
app.listen(5000, () => {
    console.log('Server running on port 5000');
});
