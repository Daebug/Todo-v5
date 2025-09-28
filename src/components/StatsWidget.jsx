import React from 'react';
import { useTasks } from '../context/TaskContext';
import '../styles/StatsWidget.css';

const StatsWidget = () => {
  const { tasks, stats } = useTasks();
  
  // Calculate stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const completionRate = totalTasks > 0 
    ? Math.round((completedTasks / totalTasks) * 100) 
    : 0;
  
  return (
    <div className="stats-widget">
      <h2>Statistics</h2>
      
      <div className="stats-grid">
        <div className="stat-item">
          <span className="stat-value">{stats.totalPomodoros}</span>
          <span className="stat-label">Total Pomodoros</span>
        </div>
        
        <div className="stat-item">
          <span className="stat-value">{completedTasks}</span>
          <span className="stat-label">Tasks Completed</span>
        </div>
        
        <div className="stat-item">
          <span className="stat-value">{totalTasks}</span>
          <span className="stat-label">Total Tasks</span>
        </div>
        
        <div className="stat-item">
          <span className="stat-value">{completionRate}%</span>
          <span className="stat-label">Completion Rate</span>
        </div>
      </div>
    </div>
  );
};

export default StatsWidget;