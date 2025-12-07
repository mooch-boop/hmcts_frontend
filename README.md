# hmcts_frontend

[![React](https://img.shields.io/badge/react-19.2.5-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/typescript-5.9.3-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/vite-7.2.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

React TypeScript frontend application for **hmcts_backend**.  
Created for the **Junior Software Developer – Cross Cutting (Ref: 12153)** application.

## Table of Contents

- [Description](#description)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [Available Scripts](#available-scripts)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [License](#license)

---

## Description

This project is a frontend application for the HMCTS task management system. It provides:

- Task creation and organization

The frontend is built with React, TypeScript, and Vite. Only tested in dev enviroment.

---

## Project Structure
```
hmcts_frontend/
│
├── src/
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── home.module.css
│   │   ├── NewTask.tsx
│   │   ├── newtask.module.css
│   │   ├── TaskList.tsx
│   │   └── tasklist.module.css
│   │
│   ├── App.tsx              # Main App component
│   ├── App.css              # App styles
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles
│
├── public/                  # Static assets
├── node_modules/            # Dependencies
│
├── index.html               # HTML template
├── package.json             # Project dependencies
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
├── eslint.config.js         # ESLint configuration
└── README.md                # Project documentation
```

---

## Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Steps

1. **Clone the repository:**
```bash
git clone https://github.com/mooch-boop/repo.git
cd repo/hmcts_frontend
```

2. **Install dependencies:**
```bash
npm install
```

---

## Usage

### Development Server

Start the development server with hot reload:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

Create an optimized production build:
```bash
npm run build
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

---

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint to check code quality

---

## Features

- ✅ **Task Management** - Create, view, and complete tasks
- ✅ **TypeScript** - Type-safe code for better development experience

---

## Technologies Used

- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **CSS Modules** - Scoped component styling
- **ESLint** - Code linting and quality

---

## Connecting to Backend

Make sure the backend server is running before starting the frontend:

1. Start the backend server (default: `http://localhost:4000`)
2. Test creating tasks, loading existing tasks and completing tasks

---

## License

MIT License - See LICENSE file for details