import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Testimonials.module.css';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      quote: "ACCMS made it incredibly easy to verify my credentials and build a portfolio. Within a month of graduating, I was matched with an amazing role at an international tech firm.",
      name: "Maria Santos",
      program: "BS Information Technology",
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      id: 2,
      quote: "The resume builder automatically pulled my verified grades and projects. It gave me the confidence to apply for top-tier companies knowing my academic record was officially backed by BSU.",
      name: "Juan Dela Cruz",
      program: "BS Business Administration",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      id: 3,
      quote: "As an engineering graduate, having my certifications instantly verifiable through ACCMS put my application at the top of the pile. It's a game changer for fresh grads.",
      name: "Ana Reyes",
      program: "BS Civil Engineering",
      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150"
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section className={styles.testimonialsSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.title}>Student Success Stories</h2>
        </div>
        
        <div className={styles.carousel}>
          <div 
            className={styles.cardContainer} 
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className={styles.card}>
                <div className={styles.cardContent}>
                  <Quote size={48} className={styles.quoteIcon} />
                  <p className={styles.quoteText}>"{testimonial.quote}"</p>
                  
                  <div className={styles.profileInfo}>
                    <img src={testimonial.photo} alt={testimonial.name} className={styles.profilePhoto} />
                    <div>
                      <h4 className={styles.name}>{testimonial.name}</h4>
                      <p className={styles.program}>{testimonial.program}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className={styles.controls}>
          <button className={styles.arrowBtn} onClick={prevSlide} aria-label="Previous">
            <ChevronLeft size={24} />
          </button>
          
          <div className={styles.pagination}>
            {testimonials.map((_, idx) => (
              <button 
                key={idx} 
                className={`${styles.dot} ${currentIndex === idx ? styles.active : ''}`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
          
          <button className={styles.arrowBtn} onClick={nextSlide} aria-label="Next">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
