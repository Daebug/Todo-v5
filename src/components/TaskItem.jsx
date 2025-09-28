import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { useTimer } from '../context/TimerContext';
import '../styles/TaskItem.css';

const TaskItem = ({ task }) => {
  const { 
    toggleTask, 
    deleteTask, 
    setActiveTask, 
    activeTaskId 
  } = useTasks();
  
  const { 
    isRunning, 
    timerType, 
    TIMER_TYPES 
  } = useTimer();
  
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  
  const isActive = task.id === activeTaskId;
  const isPomodoroRunning = isRunning && timerType === TIMER_TYPES.POMODORO;
  
  const handleStartFocus = (e) => {
    e.stopPropagation();
    setActiveTask(task.id);
  };
  
  const handleDelete = (e) => {
    e.stopPropagation();
    
    if (isConfirmingDelete) {
      deleteTask(task.id);
    } else {
      setIsConfirmingDelete(true);
      
      // Reset confirmation after 3 seconds
      setTimeout(() => {
        setIsConfirmingDelete(false);
      }, 3000);
    }
  };
  
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''} ${isActive ? 'active' : ''}`}>
      <div className="task-content">
        <div className="task-checkbox-container">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
            id={`task-${task.id}`}
          />
          <label htmlFor={`task-${task.id}`}></label>
        </div>
        
        <div className="task-details">
          <h3 className="task-title">{task.title}</h3>
          {task.notes && <p className="task-notes">{task.notes}</p>}
          
          <div className="task-meta">
            {task.pomodoros > 0 && (
              <span className="pomodoro-count">
                {task.pomodoros} {task.pomodoros === 1 ? 'pomodoro' : 'pomodoros'} completed
              </span>
            )}
          </div>
        </div>
      </div>
      
      <div className="task-actions">
        <button 
          className={`focus-btn ${isActive && isPomodoroRunning ? 'focusing' : ''}`}
          onClick={handleStartFocus}
          disabled={task.completed || (isActive && isPomodoroRunning)}
        >
          {isActive && isPomodoroRunning ? 'Focusing...' : 'Focus'}
        </button>
        
        <button 
          className={`delete-btn ${isConfirmingDelete ? 'confirming' : ''}`}
          onClick={handleDelete}
        >
          {isConfirmingDelete ? 'Confirm' : 'Delete'}
        </button>
      </div>
    </li>
  );
};

export default TaskItem;