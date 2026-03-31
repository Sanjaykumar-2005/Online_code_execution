# ⚡ CodeForge — Online Code Execution Platform

A full-stack online code execution platform where users can write, run, and manage code directly in the browser with real-time output.

![CodeForge - Python Execution](./screenshot-python.png)

![CodeForge - JavaScript Execution](./screenshot-javascript.png)

## ✨ Features

- 🖥️ **Monaco Code Editor** — VS Code-powered editor with syntax highlighting, IntelliSense, and bracket matching
- 🌐 **10 Languages** — Python, C++, JavaScript, Java, C, TypeScript, Rust, Go, Ruby, PHP
- ▶️ **Instant Execution** — Run code and see output in a resizable console panel
- 📥 **Stdin Input Support** — Pass input to programs that need user input
- 💾 **Save Snippets** — Save and load code snippets with Ctrl+S
- 📜 **Run History** — Automatically track all executions with timestamps
- 🌗 **Dark/Light Theme** — Toggle themes with smooth transitions
- 📑 **Multiple Tabs** — Work on multiple files simultaneously
- ⌨️ **Keyboard Shortcuts** — Ctrl+Enter to run, Ctrl+S to save
- ⚡ **Execution Stats** — View execution time for every run
- 📋 **Copy Output** — One-click copy of execution results

## 🏗️ Architecture

```
┌──────────────┐     POST /api/run-code     ┌──────────────┐
│   Frontend   │ ─────────────────────────▶ │   Backend    │
│  React/Vite  │                            │ Express API  │
│ Monaco Editor│ ◀───────────────────────── │              │
└──────────────┘     JSON response          └──────┬───────┘
                                                   │
                                            ┌──────▼───────┐
                                            │  Execution   │
                                            │   Engine     │
                                            │ Local + API  │
                                            └──────────────┘
```

The backend uses a **hybrid execution strategy**:
1. **Local execution** via `child_process` for Python, JavaScript, C, and C++ (if installed on the system)
2. **Wandbox API** as fallback for all languages (Java, TypeScript, Rust, Go, Ruby, PHP)

## 📁 Folder Structure

```
Online_code_execution/
├── frontend/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── CodeEditor.jsx    # Monaco Editor wrapper
│   │   │   ├── Header.jsx        # App header + controls
│   │   │   ├── InputPanel.jsx    # Stdin input panel
│   │   │   ├── OutputConsole.jsx # Output display
│   │   │   ├── Sidebar.jsx       # Snippets + history
│   │   │   ├── SnippetModal.jsx  # Save snippet dialog
│   │   │   └── TabBar.jsx        # Multi-tab support
│   │   ├── utils/
│   │   │   ├── api.js            # Backend API client
│   │   │   ├── languages.js      # Language definitions
│   │   │   └── storage.js        # localStorage utils
│   │   ├── App.jsx               # Main app component
│   │   ├── main.jsx              # Entry point
│   │   └── index.css             # Complete design system
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/                   # Node.js + Express backend
│   ├── routes/
│   │   └── execute.js            # Code execution engine
│   ├── server.js                 # Express server
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js v18+ (v20 recommended)
- npm v9+
- Python 3.x (optional, for local Python execution)

### Setup

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd Online_code_execution
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Install frontend dependencies**
```bash
cd ../frontend
npm install
```

4. **Start the backend server**
```bash
cd ../backend
npm start
#  Server running on http://localhost:5000
```

5. **Start the frontend dev server** (in a new terminal)
```bash
cd ../frontend
npm run dev
#  Frontend running on http://localhost:3000
```

6. **Open your browser** at [http://localhost:3000](http://localhost:3000)

## 🔌 API

### `POST /api/run-code`

Execute code in any supported language.

**Request:**
```json
{
  "language": "python",
  "code": "print('Hello, World!')",
  "stdin": ""
}
```

**Response:**
```json
{
  "success": true,
  "output": "Hello, World!\n",
  "error": "",
  "executionTime": "0.537s",
  "language": "Python",
  "version": "3.x"
}
```

### `GET /api/languages`

Returns a list of all supported languages with availability info.

## 🌐 Supported Languages

| Language | Icon | Local Execution | API Fallback |
|----------|------|----------------|-------------|
| Python | 🐍 | ✅ (if installed) | ✅ Wandbox |
| C++ | ⚙️ | ✅ (if GCC installed) | ✅ Wandbox |
| JavaScript | 🟨 | ✅ (Node.js) | ✅ Wandbox |
| Java | ☕ | — | ✅ Wandbox |
| C | 🔧 | ✅ (if GCC installed) | ✅ Wandbox |
| TypeScript | 🔷 | — | ✅ Wandbox |
| Rust | 🦀 | — | ✅ Wandbox |
| Go | 🐹 | — | ✅ Wandbox |
| Ruby | 💎 | — | ✅ Wandbox |
| PHP | 🐘 | — | ✅ Wandbox |

## 🎨 Design

- **Typography**: Inter (UI) + JetBrains Mono (code)
- **Theme**: Deep navy dark mode with cyan/purple gradients
- **Effects**: Glassmorphism, smooth animations, hover effects
- **Layout**: Three-panel (sidebar + editor + output) with resizable output

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + Enter` | Run code |
| `Ctrl + S` | Save snippet |

## 🚢 Deployment

### Frontend
Deploy the `frontend/` folder to **Vercel** or **Netlify**:
```bash
cd frontend
npm run build
# Deploy the dist/ folder
```

Set the environment variable `VITE_API_URL` to your backend URL.

### Backend
Deploy the `backend/` folder to **Render** or **Railway**:
- Set `PORT` environment variable
- Set `FRONTEND_URL` for CORS

## 📄 License

MIT
