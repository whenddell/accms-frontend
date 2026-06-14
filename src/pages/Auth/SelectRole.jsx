import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Building2, Briefcase, CheckCircle2 } from 'lucide-react';
import styles from './SelectRole.module.css';

const SelectRole = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(null);

  const roles = [
    {
      id: 'student',
      title: 'Student',
      icon: <GraduationCap size={32} />,
      description: 'Upload credentials, build portfolio, discover opportunities.'
    },
    {
      id: 'partner',
      title: 'Partner Company',
      icon: <Building2 size={32} />,
      description: 'Post opportunities and discover qualified students.'
    },
    {
      id: 'jpo',
      title: 'Job Placement Office',
      icon: <Briefcase size={32} />,
      description: 'Manage verification and partnerships.'
    }
  ];

  const handleContinue = () => {
    if (selectedRole === 'student') {
      navigate('/student/cor-verification');
    } else {
      // Placeholder for other roles
      alert(`Navigating to ${selectedRole} dashboard...`);
    }
  };

  return (
    <div className={styles.pageContainer}>
      <header className={styles.header}>
        <div className={styles.logoIcon}>AC</div>
        <span className={styles.logoTitle}>ACCMS</span>
      </header>

      <main className={styles.mainContent}>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>Welcome to ACCMS</h1>
          <p className={styles.subtitle}>Choose how you want to continue.</p>
        </div>

        <div className={styles.cardGrid}>
          {roles.map((role) => (
            <div 
              key={role.id}
              className={`${styles.roleCard} ${selectedRole === role.id ? styles.selected : ''}`}
              onClick={() => setSelectedRole(role.id)}
            >
              <CheckCircle2 size={24} className={styles.checkBadge} />
              <div className={styles.iconWrapper}>
                {role.icon}
              </div>
              <h3 className={styles.cardTitle}>{role.title}</h3>
              <p className={styles.cardDesc}>{role.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.actionGroup}>
          <button 
            className={styles.btnContinue}
            disabled={!selectedRole}
            onClick={handleContinue}
          >
            Continue
          </button>
          <button 
            className={styles.btnBack}
            onClick={() => navigate('/')}
          >
            Back to Home
          </button>
        </div>
      </main>
    </div>
  );
};

export default SelectRole;
