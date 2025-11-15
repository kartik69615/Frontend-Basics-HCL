import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/Card/Card';
import Modal from '../../components/Modal/Modal';
import './Provider.css';

const Provider = () => {
  const { user } = useAuth();
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Load mock patient data (in production, this would come from an API)
    const mockPatients = [
      {
        id: '1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        complianceStatus: 'Goal Met',
        goals: {
          steps: { current: 8500, target: 10000, status: 'in-progress' },
          sleep: { current: 7.5, target: 8, status: 'in-progress' },
          water: { current: 8, target: 8, status: 'met' }
        },
        preventiveCare: [
          { type: 'Annual blood test', date: '2024-02-15', status: 'upcoming' },
          { type: 'Dental checkup', date: '2024-01-10', status: 'completed' }
        ]
      },
      {
        id: '2',
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        complianceStatus: 'Missed Preventive Checkup',
        goals: {
          steps: { current: 12000, target: 10000, status: 'met' },
          sleep: { current: 6, target: 8, status: 'in-progress' },
          water: { current: 6, target: 8, status: 'in-progress' }
        },
        preventiveCare: [
          { type: 'Annual physical', date: '2024-01-05', status: 'missed' },
          { type: 'Flu vaccination', date: '2024-02-20', status: 'upcoming' }
        ]
      },
      {
        id: '3',
        name: 'Bob Johnson',
        email: 'bob.johnson@example.com',
        complianceStatus: 'Goal Met',
        goals: {
          steps: { current: 10000, target: 10000, status: 'met' },
          sleep: { current: 8, target: 8, status: 'met' },
          water: { current: 8, target: 8, status: 'met' }
        },
        preventiveCare: [
          { type: 'Eye exam', date: '2024-03-01', status: 'upcoming' },
          { type: 'Dental checkup', date: '2024-01-15', status: 'completed' }
        ]
      }
    ];
    
    setPatients(mockPatients);
    
    // Log data access
    if (user) {
      console.log(`[SECURITY LOG] Provider view accessed by ${user.email}, Time: ${new Date().toISOString()}`);
    }
  }, [user]);

  const handlePatientClick = (patient) => {
    setSelectedPatient(patient);
    setIsModalOpen(true);
    console.log(`[SECURITY LOG] Patient data accessed: ${patient.name} by ${user.email}, Time: ${new Date().toISOString()}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Goal Met':
      case 'met':
        return '#28a745';
      case 'Missed Preventive Checkup':
      case 'missed':
        return '#dc3545';
      case 'in-progress':
        return '#ffc107';
      default:
        return '#6c757d';
    }
  };

  return (
    <div className="provider-container">
      <div className="provider-header">
        <h1>Patient Management</h1>
        <p className="provider-subtitle">View and manage your assigned patients</p>
      </div>

      <div className="patients-grid">
        {patients.map((patient) => (
          <Card
            key={patient.id}
            className="patient-card card-clickable"
            onClick={() => handlePatientClick(patient)}
          >
            <div className="patient-card-header">
              <h3>{patient.name}</h3>
              <span
                className="compliance-badge"
                style={{ backgroundColor: getStatusColor(patient.complianceStatus) }}
              >
                {patient.complianceStatus}
              </span>
            </div>
            <p className="patient-email">{patient.email}</p>
            <div className="patient-summary">
              <p>Click to view detailed goals and compliance status</p>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedPatient ? `${selectedPatient.name}'s Details` : ''}
      >
        {selectedPatient && (
          <div className="patient-details">
            <div className="detail-section">
              <h3>Compliance Status</h3>
              <p className="compliance-status" style={{ color: getStatusColor(selectedPatient.complianceStatus) }}>
                {selectedPatient.complianceStatus}
              </p>
            </div>

            <div className="detail-section">
              <h3>Wellness Goals</h3>
              {Object.entries(selectedPatient.goals).map(([key, goal]) => (
                <div key={key} className="goal-item">
                  <div className="goal-name">
                    {key.charAt(0).toUpperCase() + key.slice(1)}: {goal.current} / {goal.target}
                  </div>
                  <span
                    className="goal-status-badge"
                    style={{ backgroundColor: getStatusColor(goal.status) }}
                  >
                    {goal.status === 'met' ? 'Met' : 'In Progress'}
                  </span>
                </div>
              ))}
            </div>

            <div className="detail-section">
              <h3>Preventive Care</h3>
              {selectedPatient.preventiveCare.map((care, index) => (
                <div key={index} className="care-item">
                  <div className="care-type">{care.type}</div>
                  <div className="care-info">
                    <span className="care-date">{new Date(care.date).toLocaleDateString()}</span>
                    <span
                      className="care-status-badge"
                      style={{ backgroundColor: getStatusColor(care.status) }}
                    >
                      {care.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Provider;

