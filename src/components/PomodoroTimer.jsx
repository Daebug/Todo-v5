import React, { useState } from 'react';
import { useTimer } from '../context/TimerContext';
import { useTasks } from '../context/TaskContext';
import TimerSettings from './TimerSettings';
import '../styles/PomodoroTimer.css';

const PomodoroTimer = () => {
  const {
    timerType,
    TIMER_TYPES,
    timeLeft,
    isRunning,
    startTimer,
    pauseTimer,
    resetTimer,
    setTimerType,
    formatTime
  } = useTimer();
  
  const { getActiveTask } = useTasks();
  const [showSettings, setShowSettings] = useState(false);
  
  const activeTask = getActiveTask();
  
  const handleTimerTypeChange = (type) => {
    setTimerType(type);
  };
  
  return (
    <div className="pomodoro-widget">
      <div className="timer-tabs">
        <button
          className={timerType === TIMER_TYPES.POMODORO ? 'active' : ''}
          onClick={() => handleTimerTypeChange(TIMER_TYPES.POMODORO)}
        >
          Pomodoro
        </button>
        <button
          className={timerType === TIMER_TYPES.SHORT_BREAK ? 'active' : ''}
          onClick={() => handleTimerTypeChange(TIMER_TYPES.SHORT_BREAK)}
        >
          Short Break
        </button>
        <button
          className={timerType === TIMER_TYPES.LONG_BREAK ? 'active' : ''}
          onClick={() => handleTimerTypeChange(TIMER_TYPES.LONG_BREAK)}
        >
          Long Break
        </button>
      </div>
      
      <div className="timer-display">
        <h2>{formatTime(timeLeft)}</h2>
      </div>
      
      {activeTask && timerType === TIMER_TYPES.POMODORO && (
        <div className="active-task-display">
          <p>
            <span className="working-on">WORKING ON:</span> {activeTask.title}
          </p>
        </div>
      )}
      
      <div className="timer-controls">
        {!isRunning ? (
          <button className="start-btn" onClick={startTimer}>Start</button>
        ) : (
          <button className="pause-btn" onClick={pauseTimer}>Pause</button>
        )}
        <button className="reset-btn" onClick={resetTimer}>Reset</button>
        <button 
          className="settings-btn" 
          onClick={() => setShowSettings(true)}
          aria-label="Settings"
        >
          ⚙️
        </button>
      </div>
      
      {showSettings && (
        <TimerSettings onClose={() => setShowSettings(false)} />
      )}
    </div>
  );
};

export default PomodoroTimer;