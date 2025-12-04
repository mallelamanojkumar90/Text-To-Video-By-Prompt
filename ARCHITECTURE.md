# VisionForge Architecture & Process Flow

This document explains the end-to-end process of how VisionForge turns your text into visuals.

## 1. High-Level Overview

The application follows a standard **Client-Server-API** architecture:

1.  **Client (Browser)**: The React application running on your computer.
2.  **API (OpenAI)**: The external service that performs the heavy AI processing.

## 2. Step-by-Step Process Flow

Here is what happens in the background when you click "Generate":

### Step 1: User Input & State Capture

- **Action**: You type a prompt (e.g., "Cyberpunk city") and click "Generate".
- **Code**: React's `useState` hook captures this input into the `prompt` variable.
- **Validation**: The app checks if the prompt is empty and if an API key is present.

### Step 2: Request Preparation

- **Action**: The app prepares a secure HTTP request.
- **Code**: The `handleGenerate` function constructs a JSON object:
  ```json
  {
    "model": "dall-e-3",
    "prompt": "Cyberpunk city...",
    "n": 1,
    "size": "1024x1024",
    "quality": "standard",
    "style": "vivid"
  }
  ```
- **Authentication**: It adds your API Key to the request headers: `Authorization: Bearer sk-...`

### Step 3: Network Transmission

- **Action**: The browser sends this request to OpenAI's servers (`https://api.openai.com/v1/images/generations`).
- **State**: The app enters a "Loading" state (`isGenerating = true`), showing the spinner.

### Step 4: AI Processing (Remote)

- **Action**: OpenAI receives the request.
- **Process**: Their DALL-E 3 model interprets your text and diffuses pixels to create a matching image.
- **Result**: OpenAI sends back a response containing a URL to the generated image.

### Step 5: Response Handling

- **Action**: The app receives the response.
- **Code**:
  1.  It parses the JSON response.
  2.  It extracts the image URL (`data.data[0].url`).
  3.  It updates the `generatedContent` state with this URL.
  4.  It turns off the loading spinner (`isGenerating = false`).

### Step 6: Rendering

- **Action**: React detects the state change.
- **Visual**: The component re-renders, replacing the placeholder with an `<img>` tag pointing to the new URL.

## 3. Data Flow Diagram

```mermaid
sequenceDiagram
    participant User
    participant App (React)
    participant OpenAI API

    User->>App: Enters Prompt & Clicks Generate
    App->>App: Validates Input & Key
    App->>App: Sets Loading State (Spinner)
    App->>OpenAI API: POST /v1/images/generations
    Note right of App: Sends JSON { prompt, model, size }

    activate OpenAI API
    OpenAI API-->>OpenAI API: AI Model Generates Image
    OpenAI API->>App: Returns JSON { url: "..." }
    deactivate OpenAI API

    App->>App: Updates State with Image URL
    App->>User: Displays Generated Image
```
