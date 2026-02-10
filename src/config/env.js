const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  PORT: process.env.PORT || 3000,
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  USER_EMAIL: process.env.USER_EMAIL || 'user@example.com', // Placeholder
};
