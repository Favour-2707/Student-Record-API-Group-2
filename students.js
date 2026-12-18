    console.log("Group 2 Project");
// Taiwo setup the project and .gitignore, README.md

//Please write your code below this line and also include your name in the comments section of the code
// Name: Esther
//Also let us know if the code run successfully or not

const express = require('express');

const app = express();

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

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});