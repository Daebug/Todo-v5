
import { createContext, useContext, useReducer, useEffect } from 'react';
import { useTasks } from './TaskContext';

// Create the timer context
const TimerContext = createContext();

// Timer types
const TIMER_TYPES = {
  POMODORO: 'pomodoro',
  SHORT_BREAK: 'shortBreak',
  LONG_BREAK: 'longBreak'
};

// Initial state
const initialState = {
  timerType: TIMER_TYPES.POMODORO,
  timeLeft: 25 * 60, // 25 minutes in seconds
  isRunning: false,
  settings: {
    pomodoro: 25 * 60, // 25 minutes
    shortBreak: 5 * 60, // 5 minutes
    longBreak: 15 * 60, // 15 minutes
    autoStartBreaks: false,
    autoStartPomodoros: false,
    longBreakInterval: 4
  },
  completedPomodoros: 0,
  alarmSound: 'bell'
};

// Action types
const START_TIMER = 'START_TIMER';
const PAUSE_TIMER = 'PAUSE_TIMER';
const RESET_TIMER = 'RESET_TIMER';
const TICK = 'TICK';
const SET_TIMER_TYPE = 'SET_TIMER_TYPE';
const COMPLETE_POMODORO = 'COMPLETE_POMODORO';
const UPDATE_SETTINGS = 'UPDATE_SETTINGS';
const SET_ALARM_SOUND = 'SET_ALARM_SOUND';

// Reducer
const timerReducer = (state, action) => {
  switch (action.type) {
    case START_TIMER:
      return {
        ...state,
        isRunning: true
      };
    
    case PAUSE_TIMER:
      return {
        ...state,
        isRunning: false
      };
    
    case RESET_TIMER:
      return {
        ...state,
        timeLeft: state.settings[state.timerType],
        isRunning: false
      };
    
    case TICK:
      return {
        ...state,
        timeLeft: state.timeLeft - 1
      };
    
    case SET_TIMER_TYPE:
      return {
        ...state,
        timerType: action.payload,
        timeLeft: state.settings[action.payload],
        isRunning: false
      };
    
    case COMPLETE_POMODORO:
      return {
        ...state,
        completedPomodoros: state.completedPomodoros + 1,
        timerType: (state.completedPomodoros + 1) % state.settings.longBreakInterval === 0
          ? TIMER_TYPES.LONG_BREAK
          : TIMER_TYPES.SHORT_BREAK,
        timeLeft: (state.completedPomodoros + 1) % state.settings.longBreakInterval === 0
          ? state.settings.longBreak
          : state.settings.shortBreak,
        isRunning: state.settings.autoStartBreaks
      };
    
    case UPDATE_SETTINGS:
      return {
        ...state,
        settings: {
          ...state.settings,
          ...action.payload
        },
        timeLeft: action.payload[state.timerType] || state.timeLeft
      };
    
    case SET_ALARM_SOUND:
      return {
        ...state,
        alarmSound: action.payload
      };
    
    default:
      return state;
  }
};

// Provider component
export const TimerProvider = ({ children }) => {
  const { activeTaskId, addPomodoro } = useTasks();
  
  // Initialize state from localStorage or use default
  const [state, dispatch] = useReducer(timerReducer, initialState, () => {
    const savedState = localStorage.getItem('timefocusTimer');
    return savedState ? JSON.parse(savedState) : initialState;
  });
  
  // Save to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('timefocusTimer', JSON.stringify(state));
  }, [state]);
  
  // Timer effect
  useEffect(() => {
    let timerId;
    
    if (state.isRunning && state.timeLeft > 0) {
      timerId = setInterval(() => {
        dispatch({ type: TICK });
      }, 1000);
    }
    
    return () => {
      clearInterval(timerId);
    };
  }, [state.isRunning, state.timeLeft]);
  
  // Handle timer completion
  useEffect(() => {
    if (state.timeLeft === 0) {
      // Play alarm sound
      const audio = new Audio(`/sounds/${state.alarmSound}.mp3`);
      audio.play();
      
      if (state.timerType === TIMER_TYPES.POMODORO) {
        // Add pomodoro to active task if one is set
        if (activeTaskId) {
          addPomodoro(activeTaskId);
        }
        
        // Complete pomodoro and transition to break
        dispatch({ type: COMPLETE_POMODORO });
      } else {
        // Transition from break to pomodoro
        dispatch({
          type: SET_TIMER_TYPE,
          payload: TIMER_TYPES.POMODORO
        });
        
        // Auto start next pomodoro if enabled
        if (state.settings.autoStartPomodoros) {
          dispatch({ type: START_TIMER });
        }
      }
    }
  }, [state.timeLeft, state.timerType, state.alarmSound, state.settings.autoStartPomodoros, activeTaskId, addPomodoro]);
  
  // Action creators
  const startTimer = () => {
    dispatch({ type: START_TIMER });
  };
  
  const pauseTimer = () => {
    dispatch({ type: PAUSE_TIMER });
  };
  
  const resetTimer = () => {
    dispatch({ type: RESET_TIMER });
  };
  
  const setTimerType = (timerType) => {
    dispatch({ type: SET_TIMER_TYPE, payload: timerType });
  };
  
  const updateSettings = (newSettings) => {
    dispatch({ type: UPDATE_SETTINGS, payload: newSettings });
  };
  
  const setAlarmSound = (sound) => {
    dispatch({ type: SET_ALARM_SOUND, payload: sound });
  };
  
  // Derived data
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };
  
  return (
    <TimerContext.Provider
      value={{
        ...state,
        TIMER_TYPES,
        startTimer,
        pauseTimer,
        resetTimer,
        setTimerType,
        updateSettings,
        setAlarmSound,
        formatTime
      }}
    >
      {children}
    </TimerContext.Provider>
  );
};

// Custom hook to use the timer context
export const useTimer = () => {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error('useTimer must be used within a TimerProvider');
  }
  return context;
};