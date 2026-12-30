
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Connect MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/StudentDB')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    email: String,
    rollno: Number
});

// Student Model
const Student = mongoose.model('Student', studentSchema);

// Add Student Route
app.post('/add-student', async (req, res) => {

    try {

        const student = new Student({
            name: req.body.name,
            email: req.body.email,
            rollno: req.body.rollno
        });

        await student.save();

        res.send('Student saved successfully!');

    } catch (err) {

        res.status(500).send('Error saving student');

    }

});

// Start Server
app.listen(5000, () => {
    console.log('Server running on http://localhost:5000');
});
