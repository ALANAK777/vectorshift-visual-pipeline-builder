# VectorShift Frontend Workflow Builder

![Workflow Builder Dashboard](public/main.png)

This is the React frontend for the VectorShift Workflow Pipeline Builder. It is a visual drag-and-drop node editing canvas designed to construct and analyze complex workflow graphs.

## Tech Stack
- **Framework**: React 18
- **Canvas Library**: [ReactFlow](https://reactflow.dev/) (v11)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Styling**: Vanilla CSS with custom CSS variables (light theme, purple accent)

---

## Directory Structure

```
frontend/
├── src/
│   ├── nodes/
│   │   ├── BaseNode.js       # Core abstraction for all node cards
│   │   ├── icons.js          # Lightweight SVG icons for nodes & buttons
│   │   ├── nodeConfigs.js    # Declarative definition configurations for all nodes
│   │   └── {inputNode, ...}  # Custom node wrappers
│   ├── App.js                # App shell (combines topbar, canvas, and toolbar)
│   ├── ui.js                 # ReactFlow canvas orchestration (Drag & Drop, connections)
│   ├── store.js              # Zustand store for node/edge states
│   ├── submit.js             # Submit handler & validation results modal
│   ├── theme.css             # Main styling system, design tokens, and CSS variables
│   └── index.css             # Root styles
├── package.json              # Project scripts and dependencies
└── README.md                 # Frontend documentation
```

---

## Features

### 1. Node Abstraction (`BaseNode`)
All nodes share a unified structure and layout declared programmatically via configuration, dramatically reducing duplicate boilerplate code. It controls:
- **Card Shell**: Border-radius, shadow, hover-lift, active state.
- **Card Header**: Action controls (Collapse, Settings, Close/Delete) and category-colored icon.
- **Name Pill**: A clear, stylized badge displaying the unique ID (e.g. `input_0`).
- **Fields**: Renders custom UI controls (select dropdowns, text inputs, textareas) dynamically and binds their values directly to the Zustand store.

### 2. Supported Nodes (9 Total)
- **Input Node**: Configures variable inputs (Type: Text/File).
- **Output Node**: Configures output endpoints (Type: Text/Image).
- **LLM Node**: Connects system prompt, user prompt, and provides the generated response output.
- **Text Node**: Supports multi-line input and variable variables (see below).
- **Math Node**: Evaluates mathematical operations (＋, −, ×, ÷) between two target handles.
- **Filter Node**: Filters input data based on a text condition.
- **API Node**: Configures endpoint URL and HTTP methods (GET, POST, PUT, DELETE).
- **Note Node**: Render a sticky-note card for annotations (contains no inputs or handles).
- **Image Node**: Previews an image fetched from a specified URL.

### 3. Dynamic Text Node (Auto-Grow & Variables)
- **Auto-Resize**: The textarea grows dynamically in response to multi-line input, adjusting the node width and height.
- **Variable Parsing**: Parses text templates on the fly looking for `{{ variableName }}` syntax. Each unique, valid JavaScript variable name parsed creates a new target handle on the left, which dynamically registers in the ReactFlow backend structure.

### 4. Interactive Palette (Toolbar)
- Categorizes all nodes using horizontal category tabs (e.g. "Input/Output", "Logic", "Utilities").
- Search bar allows users to filter nodes quickly.
- Supports smooth HTML5 drag-and-drop onto the ReactFlow canvas.

---

## Local Development

### Installation & Run

1. Navigate to the `frontend/` folder:
   ```bash
   cd frontend
   ```
2. Copy the `.env.example` file to `.env` (it will default `REACT_APP_API_URL` to the local port):
   ```bash
   cp .env.example .env
   ```
3. Install npm dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm start
   ```
   Open `http://localhost:3000` to view it in the browser.

---

## Production Deployment & Configuration

### Environment Variables
For production builds, configure the endpoint of your deployed backend by specifying:
- `REACT_APP_API_URL`: The base URL of your FastAPI server (e.g., `https://your-backend-project.vercel.app`).
- If left empty, it falls back to `http://localhost:8000`.

### Vercel Deployment
1. Connect the repository to Vercel.
2. Select **`frontend`** as the Root Directory.
3. Add the **`REACT_APP_API_URL`** environment variable in your Vercel project settings.
4. Vercel will automatically detect Create React App and build using `npm run build`.
