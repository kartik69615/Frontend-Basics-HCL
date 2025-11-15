import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/Card/Card';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [wellnessGoals, setWellnessGoals] = useState({
    steps: { current: 4500, target: 10000, unit: 'steps' },
    sleep: { current: 6.5, target: 8, unit: 'hours' },
    water: { current: 4, target: 8, unit: 'glasses' }
  });

  const [reminders, setReminders] = useState([
    { id: 1, type: 'Annual blood test', date: '2024-02-15', status: 'upcoming' },
    { id: 2, type: 'Dental checkup', date: '2024-03-01', status: 'upcoming' },
    { id: 3, type: 'Flu vaccination', date: '2024-01-20', status: 'completed' }
  ]);

  const healthTips = [
    "Stay hydrated by drinking at least 8 glasses of water daily.",
    "Aim for 7-9 hours of sleep each night for optimal health.",
    "Take a 10-minute walk after meals to aid digestion.",
    "Practice deep breathing exercises to reduce stress.",
    "Include at least 5 servings of fruits and vegetables in your daily diet."
  ];

  const [healthTip] = useState(
    healthTips[Math.floor(Math.random() * healthTips.length)]
  );

  useEffect(() => {
    // Log data access for security
    if (user) {
      console.log(`[SECURITY LOG] Data access: Dashboard viewed by ${user.email}, Time: ${new Date().toISOString()}`);
    }
  }, [user]);

  const calculateProgress = (current, target) => {
    return Math.min((current / target) * 100, 100);
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return '#28a745';
    if (percentage >= 50) return '#ffc107';
    return '#dc3545';
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome back, {user?.name}!</h1>
        <p className="dashboard-subtitle">Here's your health overview</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-section">
          <h2>Wellness Goals Progress</h2>
          {Object.entries(wellnessGoals).map(([key, goal]) => {
            const progress = calculateProgress(goal.current, goal.target);
            return (
              <Card key={key} className="goal-card">
                <div className="goal-header">
                  <h3>{key.charAt(0).toUpperCase() + key.slice(1)}</h3>
                  <span className="goal-progress-text">
                    {goal.current} / {goal.target} {goal.unit}
                  </span>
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
                <div className="progress-percentage">{Math.round(progress)}%</div>
              </Card>
            );
          })}
        </div>

        <div className="dashboard-section">
          <h2>Preventive Care Reminders</h2>
          {reminders.map((reminder) => (
            <Card key={reminder.id} className="reminder-card">
              <div className="reminder-content">
                <div className="reminder-icon">
                  {reminder.status === 'completed' ? '✓' : '📅'}
                </div>
                <div className="reminder-details">
                  <h3>{reminder.type}</h3>
                  <p className="reminder-date">
                    {reminder.status === 'upcoming' 
                      ? `Upcoming: ${new Date(reminder.date).toLocaleDateString()}`
                      : `Completed: ${new Date(reminder.date).toLocaleDateString()}`
                    }
                  </p>
                </div>
                <span className={`reminder-status status-${reminder.status}`}>
                  {reminder.status}
                </span>
              </div>
            </Card>
          ))}
        </div>

        <div className="dashboard-section full-width">
          <Card className="health-tip-card">
            <h2>💡 Health Tip of the Day</h2>
            <p className="health-tip-text">{healthTip}</p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

