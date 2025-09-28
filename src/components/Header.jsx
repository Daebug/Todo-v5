import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import '../styles/Header.css';

const Header = ({ onAddTask }) => {
  const { filter, setFilter } = useTasks();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          <h1>TimeFocus</h1>
        </div>
        
        <button 
          className="mobile-menu-toggle" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        
        <nav className={`nav ${mobileMenuOpen ? 'nav-open' : ''}`}>
          <div className="task-filters">
            <button 
              className={filter === 'all' ? 'active' : ''} 
              onClick={() => setFilter('all')}
            >
              All Tasks
            </button>
            <button 
              className={filter === 'active' ? 'active' : ''} 
              onClick={() => setFilter('active')}
            >
              Active
            </button>
            <button 
              className={filter === 'completed' ? 'active' : ''} 
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>
          
          <button className="add-task-btn" onClick={onAddTask}>
            <span>+</span> Add Task
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;