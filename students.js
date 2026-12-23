require('dotenv').config();
console.log("Group 2 Project");
// Taiwo setup the project and .gitignore, README.md

//Please write your code below this line and also include your name in the comments section of the code
// Name: Esther
//Also let us know if the code run successfully or not

const express = require('express');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;;

app.get('/', (req, res) => {
    res.send('Welcome to Group 2 API!');
});

// Esther: GET routes tested in Postman, ran successfully
// ---- GET routes ----
// Temporary sample data so the GET routes can be tested
let students = [
  { id: 1, name: 'Ada', age: 20, course: 'Computer Science' },
  { id: 2, name: 'Tunde', age: 22, course: 'Engineering' }
];

// GET all students
app.get('/students', (req, res) => {
  res.status(200).json(students);
});

// GET one student by id
app.get('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }

  res.status(200).json(student);
});
// ---- end of GET routes ----

// Name: Lirael
// Lirael: POST route tested in Postman, ran successfully
// POST route to add a new student
app.post('/students', (req, res) => {
  const { name, age, course } = req.body || {};
  
          //Name: Favour
          //Favour: Validation and POST route tested in Postman, ran successfully
          //Validating required student details
  const missingFields = [];

  if (typeof name !== 'string' || name.trim() === '') {
    missingFields.push('name');
  }

  if (age === undefined || age === null || age === '') {
    missingFields.push('age');
  }

  if (typeof course !== 'string' || course.trim() === '') {
    missingFields.push('course');
  }

  if (missingFields.length > 0) {
    return res.status(400).json({
      message: 'Missing or empty required fields',
      missingFields: missingFields
    });
  }

  if (!Number.isInteger(age) || age <= 0) {
    return res.status(400).json({
      message: 'Age must be a positive whole number'
    });
  } 


  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name: name,
    age: age,
    course: course
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});


// Name: Abdullah Yekeen Abdulraheem
// PUT route to update an existing student
app.put('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, age, course } = req.body || {};

  // Find the student using the ID
  const student = students.find(s => s.id === id);

  // Check if student exists
  if (!student) {
    return res.status(404).json({
      error: 'Student not found'
    });
  }

  // Validate required fields
  if (
    typeof name !== 'string' || name.trim() === '' ||
    !Number.isInteger(age) || age <= 0 ||
    typeof course !== 'string' || course.trim() === ''
  ) {
    return res.status(400).json({
      error: 'Name, valid age, and course are required'
    });
  }

  // Update student details
  student.name = name.trim();
  student.age = age;
  student.course = course.trim();

  // Return updated student
  res.status(200).json(student);
});


// NAME: ANGWI LORIETA
// TASK: DELETE STUDENT ROUTE

app.delete('/students/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const studentIndex = students.findIndex(
        student => student.id === id
    );

    if (studentIndex === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(studentIndex, 1);

    res.status(200).json({
        message: "Student deleted successfully"
    });

});

// Mujtaba - All routes tested successfully in Postman
// Link to Postman: https://omogirima05-7506524.postman.co/workspace/7667b506-593a-42d1-8cb7-69554e5b9fd4/documentation/60965702-f5384a32-0077-4de2-9776-f696a76f92c5
// GET, POST, PUT, DELETE
// Changed 'Welcome to group API' to 'Welcome to Group 4 API'

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
