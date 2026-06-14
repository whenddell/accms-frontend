import React from 'react';
import { Building2, Command, Hexagon, Component, Blocks, Globe2 } from 'lucide-react';
import styles from './PartnerCompanies.module.css';

const PartnerCompanies = () => {
  return (
    <section id="partners" className={styles.partnersSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>Trusted by Top Industry Leaders</h2>
        
        <div className={styles.logoGrid}>
          <div className={`${styles.partnerLogo} ${styles.ayala}`}>
            <Building2 size={32} /> Ayala Group
          </div>
          <div className={`${styles.partnerLogo} ${styles.sm}`}>
            <Command size={32} /> SM Supermalls
          </div>
          <div className={`${styles.partnerLogo} ${styles.pldt}`}>
            <Hexagon size={32} /> PLDT
          </div>
          <div className={`${styles.partnerLogo} ${styles.accenture}`}>
            <Component size={32} /> Accenture
          </div>
          <div className={`${styles.partnerLogo} ${styles.ibm}`}>
            <Blocks size={32} /> IBM
          </div>
          <div className={`${styles.partnerLogo} ${styles.deloitte}`}>
            <Globe2 size={32} /> Deloitte
          </div>
        </div>
        
        <button className={styles.viewAllBtn}>
          View All Partners &rarr;
        </button>
      </div>
    </section>
  );
};

export default PartnerCompanies;
