import React, { useEffect, useState, useRef } from 'react';
import styles from './HowItWorks.module.css';

const HowItWorks = () => {
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef(null);
  
  const steps = [
    { id: 1, title: 'Register' },
    { id: 2, title: 'Upload COR' },
    { id: 3, title: 'Upload Credentials' },
    { id: 4, title: 'Verification' },
    { id: 5, title: 'Build Portfolio' },
    { id: 6, title: 'Career Matching' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          // Animate progress when section is visible
          setTimeout(() => setProgress(20), 500);
          setTimeout(() => setProgress(40), 1000);
          setTimeout(() => setProgress(60), 1500);
          setTimeout(() => setProgress(80), 2000);
          setTimeout(() => setProgress(100), 2500);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Calculate active steps based on progress
  const getActiveState = (index) => {
    const threshold = (index / (steps.length - 1)) * 100;
    return progress >= threshold - 5; // slight tolerance
  };

  return (
    <section id="how-it-works" className={styles.howItWorksSection} ref={sectionRef}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.title}>How ACCMS Works</h2>
        </div>
        
        <div className={styles.timeline}>
          <div 
            className={styles.timelineProgress} 
            style={{ 
              width: window.innerWidth > 1024 ? `${progress}%` : '4px',
              height: window.innerWidth <= 1024 ? `${progress}%` : '4px'
            }} 
          />
          
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              className={`${styles.step} ${getActiveState(index) ? styles.active : ''}`}
            >
              <div className={styles.circle}>{step.id}</div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
