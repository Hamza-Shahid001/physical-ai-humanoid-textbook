import React from 'react';
import styles from './styles.module.css';

export default function IntroductoryParagraph() {
  return (
    <section className={styles.introSection}>
      <div className="container">
        <div className="row">
          <div className="col col--8 col--offset-2">
            <p className={styles.introParagraph}>
              Welcome to the Physical AI & Humanoid Robotics Textbook. This is a complete and practical learning system where you master the future: humanoid robotics, simulations, VLA systems, hardware and advanced AI for next-generation intelligent machines. Dive into the world of robotics and artificial intelligence, and learn how to build and program the intelligent machines of tomorrow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
