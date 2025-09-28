import { createContext, useContext, useReducer, useEffect } from 'react';

// Create the context
const TaskContext = createContext();

// Initial state
const initialState = {
  tasks: [],
  activeTaskId: null,
  filter: 'all', // all, active, completed
  stats: {
    totalCompleted: 0,
    totalPomodoros: 0
  }
};

// Action types
const ADD_TASK = 'ADD_TASK';
const DELETE_TASK = 'DELETE_TASK';
const TOGGLE_TASK = 'TOGGLE_TASK';
const UPDATE_TASK = 'UPDATE_TASK';
const SET_ACTIVE_TASK = 'SET_ACTIVE_TASK';
const ADD_POMODORO = 'ADD_POMODORO';
const SET_FILTER = 'SET_FILTER';

// Reducer
const taskReducer = (state, action) => {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, action.payload]
      };
    
    case DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
        activeTaskId: state.activeTaskId === action.payload ? null : state.activeTaskId
      };
    
    case TOGGLE_TASK:
        return {
          ...state,
          tasks: state.tasks.map(task => 
            task.id === action.payload
              ? { ...task, completed: !task.completed }
              : task
          ),
          stats: {
            ...state.stats,
            totalCompleted: state.tasks.find(task => task.id === action.payload)?.completed
              ? state.stats.totalCompleted - 1
              : state.stats.totalCompleted + 1
          }
        };
      
    case UPDATE_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? action.payload : task
        )
      };
    
    case SET_ACTIVE_TASK:
      return {
        ...state,
        activeTaskId: action.payload
      };
    
    case ADD_POMODORO:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.taskId
            ? { ...task, pomodoros: task.pomodoros + 1 }
            : task
        ),
        stats: {
          ...state.stats,
          totalPomodoros: state.stats.totalPomodoros + 1
        }
      };
    
    case SET_FILTER:
      return {
        ...state,
        filter: action.payload
      };
    
    default:
      return state;
  }
};

// Provider component
export const TaskProvider = ({ children }) => {
  // Initialize state from localStorage or use default
  const [state, dispatch] = useReducer(taskReducer, initialState, () => {
    const savedState = localStorage.getItem('timefocusTasks');
    return savedState ? JSON.parse(savedState) : initialState;
  });
  
  // Save to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('timefocusTasks', JSON.stringify(state));
  }, [state]);
  
  // Action creators
  const addTask = (task) => {
    dispatch({
      type: ADD_TASK,
      payload: {
        ...task,
        id: Date.now(),
        completed: false,
        pomodoros: 0,
        createdAt: new Date().toISOString()
      }
    });
  };
  
  const deleteTask = (id) => {
    dispatch({ type: DELETE_TASK, payload: id });
  };
  
  const toggleTask = (id) => {
    dispatch({ type: TOGGLE_TASK, payload: id });
  };
  
  const updateTask = (task) => {
    dispatch({ type: UPDATE_TASK, payload: task });
  };
  
  const setActiveTask = (id) => {
    dispatch({ type: SET_ACTIVE_TASK, payload: id });
  };
  
  const addPomodoro = (taskId) => {
    dispatch({ type: ADD_POMODORO, payload: { taskId } });
  };
  
  const setFilter = (filter) => {
    dispatch({ type: SET_FILTER, payload: filter });
  };
  
  // Get active task object
  const getActiveTask = () => {
    return state.tasks.find(task => task.id === state.activeTaskId) || null;
  };
  
  // Get filtered tasks
  const getFilteredTasks = () => {
    switch (state.filter) {
      case 'active':
        return state.tasks.filter(task => !task.completed);
      case 'completed':
        return state.tasks.filter(task => task.completed);
      default:
        return state.tasks;
    }
  };
  
  return (
    <TaskContext.Provider
      value={{
        tasks: state.tasks,
        activeTaskId: state.activeTaskId,
        filter: state.filter,
        stats: state.stats,
        addTask,
        deleteTask,
        toggleTask,
        updateTask,
        setActiveTask,
        addPomodoro,
        setFilter,
        getActiveTask,
        getFilteredTasks
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

// Custom hook to use the task context
export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};

