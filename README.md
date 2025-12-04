# VisionForge - Text to Video Generator

A modern, premium web application for generating videos from text prompts.

## Features

- **Sleek UI**: Dark mode, neon accents, and glassmorphism effects.
- **Responsive Design**: Works beautifully on all devices.
- **Simulation Mode**: Currently simulates video generation for demonstration purposes.

## Getting Started

1.  **Install Dependencies**:

    ```bash
    npm install
    ```

2.  **Run the Development Server**:

    ```bash
    npm run dev
    ```

3.  **Open in Browser**:
    Navigate to `http://localhost:5173` (or the port shown in the terminal).

## Integration with Real AI

To connect this to a real Text-to-Video API (like OpenAI Sora, Runway, or Replicate):

1.  Open `src/App.jsx`.
2.  Locate the `handleGenerate` function.
3.  Replace the `setTimeout` simulation with a real API call.

Example (using a hypothetical API):

```javascript
const response = await fetch("https://api.example.com/generate", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer YOUR_API_KEY",
  },
  body: JSON.stringify({ prompt: prompt }),
});
const data = await response.json();
setVideoUrl(data.video_url);
```

## Tech Stack

- **Vite**: Fast build tool and dev server.
- **React**: UI library.
- **CSS**: Custom vanilla CSS for maximum styling control.
