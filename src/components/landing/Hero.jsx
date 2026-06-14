import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Users, Award, FileCheck } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        {/* Left Column */}
        <div className={styles.leftCol}>
          <div className={styles.badge}>
            Empowering Students. Connecting Opportunities.
          </div>
          
          <h1 className={styles.headline}>
            Your Academic Journey.
            <span>Your Career Destination.</span>
          </h1>
          
          <p className={styles.subheadline}>
            Transform verified academic credentials into meaningful career opportunities. Join the secure platform exclusively built for Batangas State University – TNEU.
          </p>
          
          <div className={styles.featurePills}>
            <div className={styles.pill}>
              <CheckCircle2 size={16} className={styles.checkIcon} /> OCR Credential Processing
            </div>
            <div className={styles.pill}>
              <CheckCircle2 size={16} className={styles.checkIcon} /> Credential Verification
            </div>
            <div className={styles.pill}>
              <CheckCircle2 size={16} className={styles.checkIcon} /> Smart Career Matching
            </div>
          </div>
          
          <div className={styles.ctaGroup}>
            <button 
              className={styles.primaryCta}
              onClick={() => navigate('/auth/select-role')}
            >
              Get Started &rarr;
            </button>
            <button 
              className={styles.secondaryCta}
              onClick={() => navigate('/student/cor-verification')}
            >
              Verify Through COR
            </button>
          </div>
        </div>
        
        {/* Right Column */}
        <div className={styles.rightCol}>
          <div className={styles.imageWrapper}>
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000" 
              alt="Diverse university students on campus" 
              className={styles.heroImg} 
            />
            <div className={styles.imageOverlay}></div>
          </div>
          
          {/* Floating Stat Cards */}
          <div className={`${styles.statCard} ${styles.statCard1}`}>
            <div className={styles.statIcon}>
              <Users size={20} />
            </div>
            <div className={styles.statInfo}>
              <h4>120K+</h4>
              <p>Students & Alumni</p>
            </div>
          </div>
          
          <div className={`${styles.statCard} ${styles.statCard2}`}>
            <div className={styles.statIcon}>
              <Award size={20} />
            </div>
            <div className={styles.statInfo}>
              <h4>85K+</h4>
              <p>Verified Profiles</p>
            </div>
          </div>
          
          <div className={`${styles.statCard} ${styles.statCard3}`}>
            <div className={styles.statIcon}>
              <FileCheck size={20} />
            </div>
            <div className={styles.statInfo}>
              <h4>150K+</h4>
              <p>Credentials Confirmed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
