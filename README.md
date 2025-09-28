# TimeFocus

A React-based productivity application that combines the Pomodoro Technique with task management to help users focus and track their productivity.

## Features

### Pomodoro Timer
- **Timer Modes**: Pomodoro (25 min), Short Break (5 min), Long Break (15 min)
- **Customizable Settings**: Adjust timer durations for different work/break periods
- **Auto Transitions**: Optional automatic transitions between work and break periods
- **Audio Alerts**: Configurable alarm sounds when timers complete
- **Long Break Intervals**: Automatic long breaks after configurable number of pomodoros

### Task Management
- **Task Creation**: Add tasks with titles and descriptions
- **Task Tracking**: Mark tasks as complete/incomplete
- **Active Task**: Set an active task to work on during pomodoro sessions
- **Pomodoro Counting**: Track completed pomodoros per task
- **Task Filtering**: View all, active, or completed tasks
- **Local Storage**: Tasks persist between sessions

### Statistics & Progress
- **Completion Tracking**: View total completed tasks and pomodoros
- **Progress Visualization**: Real-time statistics widget
- **Performance Insights**: Track productivity over time

### User Experience
- **Theme Switching**: Toggle between light and dark themes
- **Responsive Design**: Works across different screen sizes
- **Intuitive Interface**: Clean, distraction-free design

## Technology Stack

- **Frontend**: React 19.0.0 with functional components and hooks
- **Build Tool**: Vite 6.2.0 for fast development and building
- **State Management**: React Context API with useReducer
- **Styling**: CSS modules and custom CSS
- **Data Persistence**: localStorage for client-side data storage
- **Development**: ESLint for code quality

## Project Structure

```
src/
├── components/           # React components
│   ├── AddTaskForm.jsx   # Modal form for creating tasks
│   ├── Header.jsx        # Application header
│   ├── PomodoroTimer.jsx # Main timer component
│   ├── StatsWidget.jsx   # Statistics display
│   ├── TaskItem.jsx      # Individual task component
│   ├── TaskList.jsx      # Task list container
│   ├── ThemeSwitcher.jsx # Theme toggle component
│   └── TimerSettings.jsx # Timer configuration modal
├── context/              # React Context providers
│   ├── TaskContext.jsx   # Task state management
│   └── TimerContext.jsx  # Timer state management
├── styles/               # CSS stylesheets
├── assets/               # Static assets
├── App.jsx               # Main application component
├── main.jsx              # Application entry point
└── index.css             # Global styles
```

## Getting Started

### Prerequisites
- Node.js (version 18 or higher recommended)
- npm or yarn package manager

### Installation

1. Clone the repository
2. Navigate to the project directory:
   ```bash
   cd TimeFocus
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

### Building for Production

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Code Quality

Run ESLint to check code quality:
```bash
npm run lint
```

## Usage

1. **Set Up Tasks**: Click "Add Task" to create tasks you want to work on
2. **Select Active Task**: Choose which task to focus on during pomodoro sessions
3. **Start Timer**: Click "Start" to begin a 25-minute pomodoro session
4. **Take Breaks**: The app will automatically suggest breaks after each pomodoro
5. **Track Progress**: Monitor your completed tasks and pomodoros in the stats widget
6. **Customize Settings**: Adjust timer durations and preferences using the settings menu

## Data Storage

All data (tasks, timer settings, statistics) is stored locally in your browser using localStorage. No external servers or accounts are required.

## Browser Compatibility

TimeFocus works in all modern browsers that support:
- ES6+ JavaScript features
- CSS Grid and Flexbox
- localStorage API
- Audio API (for timer alerts)
