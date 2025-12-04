
# Recipe Chatbot 3D

A modern, 3D-enhanced recipe chatbot application built with React, Vite, and Three.js.

## Features

- **3D Interactive Scene**: A floating robot companion built with React Three Fiber.
- **Smart Recipe Chat**: Ask for recipes like pancakes, pasta, pizza, etc.
- **Modern UI**: Glassmorphism design with smooth animations.
- **No Backend Required**: Runs entirely in the browser.

## Prerequisites

- Node.js (v14 or higher)
- npm (usually comes with Node.js)

## Installation

1. Open a terminal in this directory.
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Project

To start the development server:

```bash
npm run dev
```

Then open your browser and navigate to the URL shown (usually `http://localhost:5173`).

## Project Structure

- `src/components/Scene.jsx`: The 3D robot and environment.
- `src/components/ChatInterface.jsx`: The chat UI and logic.
- `src/utils/recipeAI.js`: The recipe generation logic (ported from the original PHP).
- `src/styles/`: CSS files for styling.

## API Key Configuration

The project currently uses a local mock AI to provide instant recipe responses without an API key, replicating the original behavior. 

If you wish to connect a real AI API (like OpenAI or Gemini):
1. Open `src/utils/recipeAI.js`.
2. Replace the `getRecipeResponse` function with your API call.
