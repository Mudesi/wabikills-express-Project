const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.get('/', (req, res) => {
    res.send('Welcome to WabiSkills 9th Round!');
});
app.post('/register', (req, res) => {

    const { fullName, email, course } = req.body ;
 res.send(`
        <h2>Registration Successful!</h2>
        <p>Full Name: ${fullName}</p>
        <p>Email: ${email}</p>
        <p>Course: ${course}</p>
    `);
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
