import React from 'react';
import { ScanText, ShieldCheck, Briefcase, FileText, Target, Lock } from 'lucide-react';
import styles from './Features.module.css';

const Features = () => {
  const features = [
    {
      icon: <ScanText size={28} strokeWidth={1.5} />,
      title: 'OCR Processing',
      description: 'Automatically extract and structure data from your uploaded academic credentials using advanced optical character recognition.'
    },
    {
      icon: <ShieldCheck size={28} strokeWidth={1.5} />,
      title: 'Credential Verification',
      description: 'Ensure authenticity with automated matching against Batangas State University’s internal registry records.'
    },
    {
      icon: <Briefcase size={28} strokeWidth={1.5} />,
      title: 'Digital Portfolio',
      description: 'Build a comprehensive online portfolio that showcases your verified skills, projects, and academic achievements.'
    },
    {
      icon: <FileText size={28} strokeWidth={1.5} />,
      title: 'Resume Builder',
      description: 'Generate professional, ATS-friendly resumes instantly based on your verified credentials and profile data.'
    },
    {
      icon: <Target size={28} strokeWidth={1.5} />,
      title: 'Smart Job Matching',
      description: 'Get personalized career opportunities tailored to your degree, verified skills, and academic performance.'
    },
    {
      icon: <Lock size={28} strokeWidth={1.5} />,
      title: 'Secure & Private',
      description: 'Your data is protected with enterprise-grade security. Control exactly what information employers can see.'
    }
  ];

  return (
    <section id="features" className={styles.featuresSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.title}>Why Choose ACCMS</h2>
          <p className={styles.subtitle}>
            A complete ecosystem designed to transition Batangas State University students seamlessly from graduation to their ideal career.
          </p>
        </div>
        
        <div className={styles.grid}>
          {features.map((feature, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.iconWrapper}>
                {feature.icon}
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDesc}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
