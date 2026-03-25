// Import Express framework
const express = require('express');

// Create an Express application
const app = express();
const port = 3000;

// Middleware to parse incoming JSON data from requests
app.use(express.json());

// In-memory database (Array) to store student records
let students = [
    { id: 1, name: "Vedant", email: "vedant@example.com", courses: ["Math", "Physics"] }
];

// Helper function to generate new IDs
const generateId = () => students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;

/* ==========================================
   1. GET METHOD: View all students
   ========================================== */
app.get('/students', (req, res) => {
    res.json({ message: 'Returning list of all students', data: students });
});

/* ==========================================
   2. GET METHOD: View a specific student by ID
   ========================================== */
app.get('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const student = students.find(s => s.id === studentId);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: 'Student details found', data: student });
});

/* ==========================================
   3. POST METHOD: Add a new student
   ========================================== */
app.post('/students', (req, res) => {
    const { name, email, courses } = req.body;

    if (!name || !email) {
        return res.status(400).json({ message: "Name and Email are required!" });
    }

    const newStudent = {
        id: generateId(),
        name: name,
        email: email,
        courses: courses || [] // Default to empty array if no courses provided
    };

    students.push(newStudent);
    res.status(201).json({ message: 'Student created successfully', user: newStudent });
});

/* ==========================================
   4. PUT METHOD: Update student records
   ========================================== */
app.put('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const { name, email } = req.body;
    
    const studentIndex = students.findIndex(s => s.id === studentId);

    if (studentIndex === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    // Update the data
    if (name) students[studentIndex].name = name;
    if (email) students[studentIndex].email = email;

    res.json({ 
        message: `Student with ID ${studentId} updated`, 
        updatedUser: students[studentIndex] 
    });
});

/* ==========================================
   5. POST METHOD: Manage Course Enrollments (Add a course)
   ========================================== */
app.post('/students/:id/courses', (req, res) => {
    const studentId = parseInt(req.params.id);
    const { courseName } = req.body;

    const student = students.find(s => s.id === studentId);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }
    if (!courseName) {
        return res.status(400).json({ message: "Course name is required" });
    }

    student.courses.push(courseName);
    res.json({ message: `Successfully enrolled in ${courseName}`, data: student });
});

/* ==========================================
   6. DELETE METHOD: Delete a student entry
   ========================================== */
app.delete('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === studentId);

    if (studentIndex === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    // Remove the student from the array
    students.splice(studentIndex, 1);
    res.json({ message: `Student with ID ${studentId} has been deleted` });
});

/* ==========================================
   START SERVER
   ========================================== */
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});