import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          {/* Column 1: Brand */}
          <div className={styles.brandCol}>
            <a href="/" className={styles.logoArea}>
              <div className={styles.logoIcon}>AC</div>
              <div className={styles.logoText}>
                <span className={styles.logoTitle}>ACCMS</span>
                <span className={styles.logoSubtitle}>Career Platform</span>
              </div>
            </a>
            <p className={styles.description}>
              The official Academic Credentials & Career Matching System of Batangas State University – TNEU.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className={styles.columnTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              <li><a href="#features">Features</a></li>
              <li><a href="#opportunities">Career Opportunities</a></li>
              <li><a href="#partners">Partners</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#help">Help Center</a></li>
            </ul>
          </div>

          {/* Column 3: For Students */}
          <div>
            <h4 className={styles.columnTitle}>For Students</h4>
            <ul className={styles.linkList}>
              <li><a href="#upload-cor">Upload Credentials</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#resume">Resume Builder</a></li>
              <li><a href="#jobs">Job Matching</a></li>
            </ul>
          </div>

          {/* Column 4: For Partners */}
          <div>
            <h4 className={styles.columnTitle}>For Partners</h4>
            <ul className={styles.linkList}>
              <li><a href="#post-job">Post Jobs</a></li>
              <li><a href="#search-students">Search Students</a></li>
              <li><a href="#partnership">Partnership Program</a></li>
              <li><a href="#contact-jpo">Contact JPO</a></li>
            </ul>
          </div>

          {/* Column 5: Contact */}
          <div>
            <h4 className={styles.columnTitle}>Contact</h4>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <MapPin size={18} className={styles.contactIcon} />
                <span>Batangas State University – TNEU<br />JPLPC Malvar Campus</span>
              </div>
              <div className={styles.contactItem}>
                <Mail size={18} className={styles.contactIcon} />
                <span>jpo.malvar@g.batstate-u.edu.ph</span>
              </div>
              <div className={styles.contactItem}>
                <Phone size={18} className={styles.contactIcon} />
                <span>(043) 778-2170</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className={styles.bottomSection}>
          <div className={styles.copyright}>
            &copy; {new Date().getFullYear()} Batangas State University - TNEU ACCMS. All rights reserved.
          </div>
          <div className={styles.legalLinks}>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#data-privacy">Data Privacy Notice</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
