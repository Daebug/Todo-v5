import React, { useState } from 'react';
import { useTimer } from '../context/TimerContext';
import '../styles/TimerSettings.css';

const TimerSettings = ({ onClose }) => {
  const { settings, updateSettings, setAlarmSound, alarmSound } = useTimer();
  
  const [formValues, setFormValues] = useState({
    pomodoro: settings.pomodoro / 60,
    shortBreak: settings.shortBreak / 60,
    longBreak: settings.longBreak / 60,
    longBreakInterval: settings.longBreakInterval,
    autoStartBreaks: settings.autoStartBreaks,
    autoStartPomodoros: settings.autoStartPomodoros
  });
  
  const [activeSound, setActiveSound] = useState(alarmSound);
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    setFormValues(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : Number(value)
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Convert minutes to seconds for timer values
    const updatedSettings = {
      ...formValues,
      pomodoro: formValues.pomodoro * 60,
      shortBreak: formValues.shortBreak * 60,
      longBreak: formValues.longBreak * 60
    };
    
    updateSettings(updatedSettings);
    setAlarmSound(activeSound);
    onClose();
  };
  
  const testSound = (sound) => {
    const audio = new Audio(`/sounds/${sound}.mp3`);
    audio.play();
  };
  
  return (
    <div className="modal-backdrop">
      <div className="timer-settings-modal">
        <div className="modal-header">
          <h2>Timer Settings</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="settings-section">
            <h3>Time (minutes)</h3>
            
            <div className="time-inputs">
              <div className="form-group">
                <label htmlFor="pomodoro">Pomodoro</label>
                <input
                  type="number"
                  id="pomodoro"
                  name="pomodoro"
                  min="1"
                  max="60"
                  value={formValues.pomodoro}
                  onChange={handleChange}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="shortBreak">Short Break</label>
                <input
                  type="number"
                  id="shortBreak"
                  name="shortBreak"
                  min="1"
                  max="30"
                  value={formValues.shortBreak}
                  onChange={handleChange}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="longBreak">Long Break</label>
                <input
                  type="number"
                  id="longBreak"
                  name="longBreak"
                  min="1"
                  max="60"
                  value={formValues.longBreak}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
          
          <div className="settings-section">
            <h3>Auto Start</h3>
            
            <div className="form-group checkbox">
              <input
                type="checkbox"
                id="autoStartBreaks"
                name="autoStartBreaks"
                checked={formValues.autoStartBreaks}
                onChange={handleChange}
              />
              <label htmlFor="autoStartBreaks">Auto-start breaks</label>
            </div>
            
            <div className="form-group checkbox">
              <input
                type="checkbox"
                id="autoStartPomodoros"
                name="autoStartPomodoros"
                checked={formValues.autoStartPomodoros}
                onChange={handleChange}
              />
              <label htmlFor="autoStartPomodoros">Auto-start pomodoros</label>
            </div>
          </div>
          
          <div className="settings-section">
            <h3>Long Break Interval</h3>
            
            <div className="form-group">
              <label htmlFor="longBreakInterval">
                Long break after
              </label>
              <div className="interval-input">
                <input
                  type="number"
                  id="longBreakInterval"
                  name="longBreakInterval"
                  min="1"
                  max="10"
                  value={formValues.longBreakInterval}
                  onChange={handleChange}
                />
                <span>pomodoros</span>
              </div>
            </div>
          </div>
          
          <div className="settings-section">
            <h3>Alarm Sound</h3>
            
            <div className="sound-options">
              {['bell', 'digital', 'kitchen', 'wood'].map(sound => (
                <div className="sound-option" key={sound}>
                  <input
                    type="radio"
                    id={`sound-${sound}`}
                    name="alarmSound"
                    checked={activeSound === sound}
                    onChange={() => setActiveSound(sound)}
                  />
                  <label htmlFor={`sound-${sound}`}>
                    {sound.charAt(0).toUpperCase() + sound.slice(1)}
                  </label>
                  <button 
                    type="button" 
                    className="test-sound-btn"
                    onClick={() => testSound(sound)}
                  >
                    Test
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          <div className="modal-footer">
            <button type="submit" className="save-settings-btn">Save Settings</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TimerSettings;