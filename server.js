
// 1. Import Express
const express = require('express');

// 2. Create an Express application
const app = express();

// 3. Middleware to read JSON data
app.use(express.json());

// 4. Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// 5. Create GET route
app.get('/', (req, res) => {
    res.send('Welcome to WabiSkills 9th Round!');
});

// 6. Create POST route
app.post('/register', (req, res) => {

    // Get student information
    const { fullName, email, course } = req.body;

    // Send successful response
    res.send(`
        <h2>Registration Successful!</h2>
        <p>Full Name: ${fullName}</p>
        <p>Email: ${email}</p>
        <p>Course: ${course}</p>
    `);
});

// 7. Start the server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
