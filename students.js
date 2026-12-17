    console.log("Group 2 Project");
// Taiwo setup the project and .gitignore, README.md

//Please write your code below this line and also include your name in the comments section of the code
// Name: John Doe
//Also let us know if the code run successfully or not

const express = require('express');

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Welcome to group  API!');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});