import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import Card from '../../components/Card/Card';
import './Goals.css';

const Goals = () => {
  const { user } = useAuth();
  const [goals, setGoals] = useState({
    steps: { current: 0, target: 10000, unit: 'steps', logs: [] },
    sleep: { current: 0, target: 8, unit: 'hours', logs: [] },
    water: { current: 0, target: 8, unit: 'glasses', logs: [] }
  });

  const [logForm, setLogForm] = useState({
    type: 'steps',
    value: '',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (user) {
      // Load saved goals from localStorage
      const savedGoals = localStorage.getItem(`goals_${user.id}`);
      if (savedGoals) {
        setGoals(JSON.parse(savedGoals));
      }
      
      // Log data access
      console.log(`[SECURITY LOG] Goals accessed by ${user.email}, Time: ${new Date().toISOString()}`);
    }
  }, [user]);

  const handleLogChange = (e) => {
    setLogForm({
      ...logForm,
      [e.target.name]: e.target.value
    });
  };

  const handleLogGoal = (e) => {
    e.preventDefault();
    
    if (!logForm.value || parseFloat(logForm.value) <= 0) {
      alert('Please enter a valid value');
      return;
    }

    const value = parseFloat(logForm.value);
    const today = new Date().toISOString().split('T')[0];
    
    const updatedGoals = { ...goals };
    const goalType = logForm.type;
    
    // Check if there's already a log for today
    const existingLogIndex = updatedGoals[goalType].logs.findIndex(
      log => log.date === today
    );

    if (existingLogIndex >= 0) {
      // Update existing log
      const oldValue = updatedGoals[goalType].logs[existingLogIndex].value;
      updatedGoals[goalType].logs[existingLogIndex].value = value;
      updatedGoals[goalType].current = updatedGoals[goalType].current - oldValue + value;
    } else {
      // Add new log
      updatedGoals[goalType].logs.push({
        date: today,
        value: value
      });
      updatedGoals[goalType].current += value;
    }

    setGoals(updatedGoals);
    
    if (user) {
      localStorage.setItem(`goals_${user.id}`, JSON.stringify(updatedGoals));
      console.log(`[SECURITY LOG] Goal logged: ${goalType} = ${value} by ${user.email}, Time: ${new Date().toISOString()}`);
    }

    // Reset form
    setLogForm({
      type: logForm.type,
      value: '',
      date: today
    });

    alert('Goal logged successfully!');
  };

  const calculateProgress = (current, target) => {
    return Math.min((current / target) * 100, 100);
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return '#28a745';
    if (percentage >= 50) return '#ffc107';
    return '#dc3545';
  };

  return (
    <div className="goals-container">
      <div className="goals-header">
        <h1>Goal Tracker</h1>
        <p className="goals-subtitle">Log your daily wellness goals</p>
      </div>

      <Card className="log-goal-card">
        <h2>Log Daily Goal</h2>
        <form onSubmit={handleLogGoal} className="log-form">
          <div className="form-row">
            <div className="form-group">
              <label className="input-label">Goal Type</label>
              <select
                name="type"
                value={logForm.type}
                onChange={handleLogChange}
                className="select-field"
              >
                <option value="steps">Steps</option>
                <option value="sleep">Sleep (hours)</option>
                <option value="water">Water (glasses)</option>
              </select>
            </div>
            <Input
              label="Value"
              type="number"
              name="value"
              value={logForm.value}
              onChange={handleLogChange}
              placeholder="Enter value"
              required
            />
            <Input
              label="Date"
              type="date"
              name="date"
              value={logForm.date}
              onChange={handleLogChange}
              required
            />
          </div>
          <Button type="submit" variant="primary">
            Log Goal
          </Button>
        </form>
      </Card>

      <div className="goals-grid">
        {Object.entries(goals).map(([key, goal]) => {
          const progress = calculateProgress(goal.current, goal.target);
          return (
            <Card key={key} className="goal-tracker-card">
              <div className="goal-tracker-header">
                <h3>{key.charAt(0).toUpperCase() + key.slice(1)}</h3>
                <span className="goal-target">
                  Target: {goal.target} {goal.unit}
                </span>
              </div>
              <div className="goal-current">
                <span className="current-value">{goal.current}</span>
                <span className="current-unit">{goal.unit}</span>
              </div>
              <div className="progress-bar-container">
                <div
                  className="progress-bar"
                  style={{
                    width: `${progress}%`,
                    backgroundColor: getProgressColor(progress)
                  }}
                />
              </div>
              <div className="progress-info">
                <span className="progress-percentage">{Math.round(progress)}%</span>
                <span className="progress-text">
                  {goal.current} / {goal.target} {goal.unit}
                </span>
              </div>
              {goal.logs.length > 0 && (
                <div className="goal-logs">
                  <h4>Recent Logs</h4>
                  <div className="logs-list">
                    {goal.logs.slice(-5).reverse().map((log, index) => (
                      <div key={index} className="log-item">
                        <span className="log-date">{new Date(log.date).toLocaleDateString()}</span>
                        <span className="log-value">{log.value} {goal.unit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Goals;

