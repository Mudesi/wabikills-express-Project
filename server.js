
// 1. Import Express
const express = require('express');

// 2. Create Express application
const app = express();

// 3. Middleware to read HTML form data
app.use(express.urlencoded({ extended: true }));

// 4. Home route
app.get('/', (req, res) => {
    res.send('Welcome to WabiSkills 9th Round!');
});

// 5. Registration route
app.post('/register', (req, res) => {

    // Get form data
    const { fullName, email, course } = req.body;

    // Display submitted information
    res.send(`
        <h2>Registration Successful!</h2>
        <p>Full Name: ${fullName}</p>
        <p>Email: ${email}</p>
        <p>Course: ${course}</p>
    `);
});

// 6. Start the server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
