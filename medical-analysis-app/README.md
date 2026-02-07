# Medical Analysis App

A full-stack web application for uploading and analyzing medical files with a mock AI backend.

## Tech Stack

- **Frontend:** React, Tailwind CSS, Vite
- **Backend:** Node.js, Express, Multer
- **Database:** MongoDB

## Prerequisites

- Node.js (v14+)
- MongoDB (running locally or URI provided)

## Setup Instructions

1.  **Clone the repository** (if applicable) or navigate to the project folder.

2.  **Install Dependencies:**

    ```bash
    # Install server dependencies
    cd medical-analysis-app/server
    npm install

    # Install client dependencies
    cd ../client
    npm install
    ```

3.  **Configure Environment:**
    - Ensure MongoDB is running.
    - The server defaults to `mongodb://localhost:27017/medical_analysis`.
    - You can edit `server/.env` to change the `MONGODB_URI` or `PORT`.

4.  **Start the Application:**

    - **Start Backend:**
      ```bash
      cd medical-analysis-app/server
      node index.js
      # Server runs on http://localhost:5000
      ```

    - **Start Frontend:**
      ```bash
      cd medical-analysis-app/client
      npm run dev
      # Client runs on http://localhost:5173
      ```

5.  **Usage:**
    - Open `http://localhost:5173` in your browser.
    - Click "Add Files" or drag & drop a PDF/Image.
    - Click "Analyze Files".
    - View the AI-generated severity and analysis report.

## Directory Structure

- `client/`: React frontend code.
- `server/`: Express backend code.
  - `uploads/`: Stores uploaded files temporarily.
  - `models/`: Mongoose schemas.
  - `index.js`: Main server entry point.

## AI Model Integration

To integrate a real AI model:
1.  Navigate to `server/index.js`.
2.  Locate the `generateAnalysis` function.
3.  Replace the mock logic with a call to your AI model's API (e.g., Python script, TensorFlow Serving, or external API).
4.  Update the `analysisResult` object with the real data returned from the model.

## Deployment

### Vercel (Frontend & Backend)
- Configure `vercel.json` to handle rewrites for the API.
- Deploy `client` as a static site.
- Deploy `server` as a Serverless Function.

License: MIT
