const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');

// 1. Render the Login/Register EJS template on GET '/'
exports.getAuthPage = (req, res) => {
    res.render('auth', {
        error: null,
        success: null,
        activeTab: 'login'
    });
};

// 2. Handle Registration Form Submission on POST '/register'
exports.register = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        // Validate that no fields are blank
        if (!fullName || !email || !password) {
            return res.render('auth', {
                error: 'All fields are required.',
                success: null,
                activeTab: 'register'
            });
        }

        // Ask the Model if the email already exists in MySQL
        const existingUser = await UserModel.findByEmail(email);
        if (existingUser) {
            return res.render('auth', {
                error: 'That email address is already registered.',
                success: null,
                activeTab: 'register'
            });
        }

        // Hash the password using bcrypt (10 salt rounds)
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // Save the new user via the Model
        await UserModel.createUser(fullName, email, passwordHash);

        // Re-render the auth page on the login tab with a green success banner
        res.render('auth', {
            error: null,
            success: 'Account created successfully! Please sign in.',
            activeTab: 'login'
        });
    } catch (error) {
        console.error('Registration Error:', error);
        res.render('auth', {
            error: 'An internal server error occurred. Please try again.',
            success: null,
            activeTab: 'register'
        });
    }
};

// 3. Handle Login Form Submission on POST '/login'
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.render('auth', {
                error: 'Please enter both email and password.',
                success: null,
                activeTab: 'login'
            });
        }

        // Fetch user from MySQL via the Model
        const user = await UserModel.findByEmail(email);
        if (!user) {
            return res.render('auth', {
                error: 'Invalid email or password.',
                success: null,
                activeTab: 'login'
            });
        }

        // Compare the plain-text password typed by the user with the hashed password in MySQL
        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.render('auth', {
                error: 'Invalid email or password.',
                success: null,
                activeTab: 'login'
            });
        }

        // Generate a signed JWT token valid for 2 hours
        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );

        // Render the dashboard EJS view with the authenticated user's details
        res.render('dashboard', {
            user: {
                id: user.id,
                fullName: user.full_name,
                email: user.email
            },
            token
        });
    } catch (error) {
        console.error('Login Error:', error);
        res.render('auth', {
            error: 'An internal server error occurred. Please try again.',
            success: null,
            activeTab: 'login'
        });
    }
};