const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const apiRoutes = require('./routes/apiRoutes');

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use('/', apiRoutes);

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        is_success: false,
        message: "Endpoint not found"
    });
});

module.exports = app;
