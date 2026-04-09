const express = require('express');
const cors = require('cors');
const path = require('path');
const studentRoutes = require('./routes/students');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/students', studentRoutes);

// Optional: Serve API documentation from /apidoc
// Because the task requires the APIDOC folder to be outside, we won't serve it directly,
// but let's provide a simple welcome message for the API root
app.get('/', (req, res) => {
    res.json({ message: "Welcome to the Student Management API. Use /api/students" });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
