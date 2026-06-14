import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
      {/* Main Navigation */}
      <nav className={styles.mainNav}>
        <div className={styles.navContent}>
          <a href="/" className={styles.logoArea}>
            <div className={styles.logoIcon}>AC</div>
            <div className={styles.logoText}>
              <span className={styles.logoTitle}>ACCMS</span>
              <span className={styles.logoSubtitle}>Career Platform</span>
            </div>
          </a>

          <div className={styles.navLinks}>
            <a href="#features" className={styles.navLink}>Features</a>
            <a href="#opportunities" className={styles.navLink}>Career Opportunities</a>
            <a href="#partners" className={styles.navLink}>Partner Companies</a>
            <a href="#about" className={styles.navLink}>About Us</a>
          </div>

          <div className={styles.ctaGroup}>
            <button className={styles.btnOutline}>Log In</button>
            <button className={styles.btnPrimary}>Get Started</button>
          </div>

          <button className={styles.mobileMenuBtn}>
            <Menu size={24} />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
