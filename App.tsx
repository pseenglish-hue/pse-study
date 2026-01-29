import React, { useEffect } from 'react';
import Hero from './components/Hero';
import Poster from './components/Poster';
import Benefits from './components/Benefits';
import Reviews from './components/Reviews';
import Schedule from './components/Schedule';
import Recommendations from './components/Recommendations';
import Notice from './components/Notice';
import ApplySection from './components/ApplySection';

const App: React.FC = () => {
  useEffect(() => {
    // 1. Hover Up Logic
    const hoverTargets = document.querySelectorAll('.hover-up');
    
    const hoverObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.35 }
    );

    hoverTargets.forEach((el) => hoverObserver.observe(el));

    // 2. Slow Scroll Activation Logic
    const scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      {
        threshold: 0.25,
        rootMargin: "0px 0px -10% 0px"
      }
    );

    const scrollTargets = document.querySelectorAll(".benefit, .review, .card");
    scrollTargets.forEach((el) => {
      el.classList.add("scroll-activate");
      scrollObserver.observe(el);
    });

    // 3. Section Title Activation Logic
    const titleObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.6 }
    );

    const sectionTitles = document.querySelectorAll(".section-title");
    sectionTitles.forEach((el) => titleObserver.observe(el));

    return () => {
      hoverObserver.disconnect();
      scrollObserver.disconnect();
      titleObserver.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen selection:bg-[#2f6f5e] selection:text-white">
      <main className="pb-28">
        <Hero />
        <Poster />
        <Benefits />
        <Reviews />
        <Schedule />
        <Recommendations />
        <Notice />
        <ApplySection />
      </main>
    </div>
  );
};

export default App;