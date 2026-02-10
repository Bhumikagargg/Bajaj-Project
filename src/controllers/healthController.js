const env = require('../config/env');

const checkHealth = (req, res) => {
    res.status(200).json({
        is_success: true,
        official_email: env.USER_EMAIL,
        message: "API is running smoothly."
    });
};

module.exports = { checkHealth };
