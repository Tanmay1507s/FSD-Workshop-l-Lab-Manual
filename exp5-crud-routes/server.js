
import express from "express";

const app = express();
const PORT = 5000;

// Middleware to read JSON data
app.use(express.json());

// Temporary student database
let students = [
    { id: 1, name: "Tanmay", course: "ECE", year: 2 },
    { id: 2, name: "Rahul", course: "CSE", year: 2 }
];

// Home route
app.get("/", (req, res) => {
    res.send("Student CRUD API is running!");
});

// GET - Fetch all students
app.get("/students", (req, res) => {
    res.status(200).json({
        message: "Students fetched successfully",
        students
    });
});

// GET - Fetch student by ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
});

// POST - Add a new student
app.post("/students", (req, res) => {
    const { name, course, year } = req.body;

    if (!name || !course || year === undefined) {
        return res.status(400).json({
            message: "Please provide name, course and year"
        });
    }

    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        course,
        year
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// PUT - Update a student
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    const { name, course, year } = req.body;

    if (name !== undefined) student.name = name;
    if (course !== undefined) student.course = course;
    if (year !== undefined) student.year = year;

    res.json({
        message: "Student updated successfully",
        student
    });
});

// DELETE - Remove a student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    const deletedStudent = students.splice(index, 1)[0];

    res.json({
        message: "Student deleted successfully",
        student: deletedStudent
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
