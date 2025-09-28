import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import TaskList from './components/TaskList';
import PomodoroTimer from './components/PomodoroTimer';
import StatsWidget from './components/StatsWidget';
import AddTaskForm from './components/AddTaskForm';
import { TaskProvider } from './context/TaskContext';
import { TimerProvider } from './context/TimerContext';
import ThemeSwitcher from './components/ThemeSwitcher';

function App() {
  const [showAddTask, setShowAddTask] = useState(false);
  
  return (
    <TaskProvider>
      <TimerProvider>
        <div className="app">
          <Header onAddTask={() => setShowAddTask(true)} />
          
          <main className="main-content">
            <div className="container">
              <div className="left-column">
                <PomodoroTimer />
                <StatsWidget />
                <ThemeSwitcher />
              </div>
              
              <div className="right-column">
                <TaskList onAddTask={() => setShowAddTask(true)} />
              </div>
            </div>
          </main>
          
          {showAddTask && (
            <AddTaskForm onClose={() => setShowAddTask(false)} />
          )}
        </div>
      </TimerProvider>
    </TaskProvider>
  );
}

export default App;