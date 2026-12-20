    console.log("Group 2 Project");
// Taiwo setup the project and .gitignore, README.md

//Please write your code below this line and also include your name in the comments section of the code
// Name: Esther
//Also let us know if the code run successfully or not

const express = require('express');

const app = express();
app.use(express.json());

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Welcome to group  API!');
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
  const { name, age, course } = req.body;

  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name: name,
    age: age,
    course: course
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});