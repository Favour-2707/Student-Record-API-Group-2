
const express = require('express');

const app = express();

app.use(express.json());//middleware

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to the Student Record API',
        status: 'API is running successfully'
    });
});

module.exports = app;
