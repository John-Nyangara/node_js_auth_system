const express = require('express');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Configure EJS as the View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to parse incoming HTML form data (application/x-www-form-urlencoded) and JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Expose the 'public' directory for CSS and client-side JS files
app.use(express.static(path.join(__dirname, 'public')));

// Mount authentication routes
app.use('/', authRoutes);

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});