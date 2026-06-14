import React, { useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Hero from '../../components/landing/Hero';
import Features from '../../components/landing/Features';
import HowItWorks from '../../components/landing/HowItWorks';
import PartnerCompanies from '../../components/landing/PartnerCompanies';
import Testimonials from '../../components/landing/Testimonials';
import CTA from '../../components/landing/CTA';
import styles from './Landing.module.css';

const Landing = () => {
  // Smooth scroll behavior
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className={styles.landingContainer}>
      <Navbar />
      
      <main className={styles.mainContent}>
        <Hero />
        <Features />
        <HowItWorks />
        <PartnerCompanies />
        <Testimonials />
        <CTA />
      </main>

      <Footer />
    </div>
  );
};

export default Landing;
