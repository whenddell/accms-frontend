import React from 'react';
import { Shield } from 'lucide-react';
import styles from './CTA.module.css';

const CTA = () => {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.banner}>
          <div className={styles.content}>
            <div className={styles.shieldLogo}>
              <Shield size={40} />
            </div>
            <div className={styles.textGroup}>
              <h2>Start Building Your Verified Career Journey Today</h2>
              <p>Join thousands of BSU students and alumni in the most trusted academic credential platform.</p>
            </div>
          </div>
          
          <div className={styles.btnGroup}>
            <button className={styles.btnPrimary}>
              Get Started
            </button>
            <button className={styles.btnOutline}>
              Explore Opportunities
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
