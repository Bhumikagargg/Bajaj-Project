# BFHL Node.js Express API

This is a production-ready REST API built with Node.js and Express, supporting mathematical operations and Google Gemini AI integration.

## Features

- **Math Operations**: Fibonacci, Prime Check, LCM, HCF.
- **AI Integration**: Google Gemini API for answering questions.
- **Validation**: Strict input validation using Zod.
- **Security**: Helmet headers and CORS enabled.
- **Architecture**: Clean MVC structure.

## Setup & Installation

1.  **Clone the repository** (if applicable) or navigate to the project folder.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Environment Configuration**:
    - Copy `.env.example` to `.env`.
    - Update `.env` with your details:
        ```
        PORT=3000
        GEMINI_API_KEY=your_gemini_api_key
        USER_EMAIL=your_email@example.com
        ```
4.  **Start the server**:
    ```bash
    node server.js
    ```
    or for development (if nodemon is installed):
    ```bash
    npx nodemon server.js
    ```

## API Endpoints

### 1. GET /health
Returns the API health status.

**Response:**
```json
{
  "is_success": true,
  "official_email": "your_email@example.com",
  "message": "API is running smoothly."
}
```

### 2. POST /bfhl
Performs operations based on the input key.

**Accepted Keys (One per request):**
- `fibonacci`: Number
- `prime`: Array of Numbers
- `lcm`: Array of Numbers
- `hcf`: Array of Numbers
- `AI`: String

**Example Request:**
```json
{
  "fibonacci": 8
}
```

**Example Response:**
```json
{
  "is_success": true,
  "official_email": "your_email@example.com",
  "data": [0, 1, 1, 2, 3, 5, 8, 13]
}
```

## Deployment

### Vercel
1.  Install Vercel CLI: `npm i -g vercel`
2.  Run `vercel` and follow the prompts.
3.  Add environment variables in the Vercel dashboard.

### Render / Railway
1.  Push code to GitHub.
2.  Connect repository to the service.
3.  Set Start Command: `node server.js`
4.  Add Environment Variables.

## Folder Structure
```
src/
├── config/         # Environment setup
├── controllers/    # Request handlers
├── routes/         # API Implementation
├── services/       # External services (Gemini)
├── utils/          # Helper functions
└── app.js          # Express app setup
server.js           # Entry point
```
