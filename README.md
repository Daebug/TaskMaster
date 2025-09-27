# 📝 TaskMaster - Advanced Todo List Application

<div align="center">

![TaskMaster](https://img.shields.io/badge/TaskMaster-v1.0.0-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.0.0-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7.2-3178C6?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0.16-38B2AC?style=for-the-badge&logo=tailwind-css)

_A modern, feature-rich todo application built with React, TypeScript, and TailwindCSS_

[🚀 Live Demo](#getting-started) • [✨ Features](#features) • [🛠️ Installation](#installation) • [📖 Usage](#usage)

</div>

## 🌟 Features

### 🎯 **Core Functionality**

- ✅ **Create, Edit, Delete Tasks** - Full CRUD operations with real-time feedback
- 🏷️ **Priority System** - High, Medium, Low, and None priority levels with color coding
- 📂 **Category Management** - Organize tasks with custom categories and colors
- 🔍 **Smart Search** - Real-time search across all task content
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile devices

### 🎨 **Advanced Features**

- 🌙 **Dark/Light Theme** - Toggle between themes with system preference detection
- 🔄 **Drag & Drop Reordering** - Intuitive task reordering with visual feedback
- 📊 **Progress Tracking** - Visual progress bars and completion statistics
- 💾 **Persistent Storage** - All data saved to localStorage with real-time storage monitoring
- ⌨️ **Keyboard Shortcuts** - Power-user friendly shortcuts for quick actions

### 🎪 **User Experience**

- 🎭 **Beautiful Animations** - Smooth transitions and micro-interactions
- 🔔 **Toast Notifications** - User-friendly feedback for all actions
- 🏗️ **Accessible Design** - ARIA labels and keyboard navigation support
- 📐 **Flexible Sorting** - Sort by date, priority, or alphabetically

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/taskmaster-todo.git
   cd taskmaster-todo
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📖 Usage

### 🎮 **Quick Start Guide**

1. **Create your first task**

   - Click the input field or press `Ctrl+N`
   - Type your task description
   - Select priority and category
   - Press `Enter` or click "Add"

2. **Organize with categories**

   - Use the sidebar to filter by category
   - Click the `+` button to create custom categories
   - Choose from 7 predefined colors

3. **Stay productive**
   - Mark tasks complete with checkboxes
   - Edit tasks by clicking the edit icon
   - Drag and drop to reorder
   - Use `Ctrl+K` for quick search

### ⌨️ **Keyboard Shortcuts**

| Shortcut | Action               |
| -------- | -------------------- |
| `Ctrl+N` | Focus new task input |
| `Ctrl+K` | Open search dialog   |
| `Enter`  | Save task            |
| `Escape` | Cancel editing       |

### 🎨 **Customization**

#### **Categories**

TaskMaster comes with 5 default categories:

- 🔹 **General** - Default category for all tasks
- 💼 **Work** - Professional tasks and projects
- 👤 **Personal** - Personal goals and activities
- 🛒 **Shopping** - Shopping lists and purchases
- 💡 **Ideas** - Creative ideas and inspiration

#### **Priority Levels**

- 🔴 **High** - Urgent tasks requiring immediate attention
- 🟡 **Medium** - Important tasks with moderate urgency
- 🔵 **Low** - Tasks that can be completed when time allows
- ⚪ **None** - Tasks without specific priority

## 🏗️ **Tech Stack**

### **Frontend**

- **React 19** - Latest React with modern features
- **TypeScript** - Type-safe JavaScript for better development
- **TailwindCSS 4** - Utility-first CSS framework
- **Vite** - Lightning-fast build tool

### **UI Components**

- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful SVG icons
- **Sonner** - Elegant toast notifications
- **Class Variance Authority** - Type-safe component variants

### **State Management**

- **React Context** - Built-in state management
- **localStorage** - Client-side data persistence
- **Custom Hooks** - Reusable stateful logic

## 📁 **Project Structure**

```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── todo/               # Todo-specific components
│   │   ├── TodoInput.tsx   # Task creation form
│   │   ├── TodoItem.tsx    # Individual task component
│   │   ├── TodoList.tsx    # Task list container
│   │   ├── TodoFilters.tsx # Filtering and sorting
│   │   └── TodoHeader.tsx  # Dashboard header
│   ├── Header.tsx          # Application header
│   ├── Sidebar.tsx         # Category management
│   ├── Layout.tsx          # Main layout wrapper
│   └── Footer.tsx          # Application footer
├── contexts/
│   └── TodoContext.tsx     # Global state management
├── types/
│   └── index.ts           # TypeScript type definitions
└── lib/
    └── utils.ts           # Utility functions
```

## 🎯 **Key Features Breakdown**

### **Responsive Design**

- **Mobile-first approach** with breakpoint-specific layouts
- **Flexible grid systems** that adapt to screen size
- **Touch-friendly interactions** for mobile devices
- **Optimized typography** for readability across devices

### **Data Persistence**

- **Automatic saving** to localStorage on every change
- **Data migration** for backwards compatibility
- **Storage monitoring** with visual usage indicators
- **Error handling** for storage quota limits

### **Accessibility**

- **ARIA labels** for screen readers
- **Keyboard navigation** support
- **High contrast** color schemes
- **Semantic HTML** structure

## 🔧 **Available Scripts**

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler
```

## 🙏 **Acknowledgments**

- [Radix UI](https://radix-ui.com/) for accessible component primitives
- [TailwindCSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Lucide](https://lucide.dev/) for the beautiful icon set
- [Sonner](https://sonner.emilkowal.ski/) for elegant toast notifications

---

<div align="center">

⭐ Don't forget to star this repo if you found it helpful!

</div>
