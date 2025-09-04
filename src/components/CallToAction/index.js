import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export default function CallToAction() {
  return (
    <section className={styles.ctaSection}>
      <div className="container text--center">
        <h2 className={styles.ctaTitle}>Ready to Start Your Journey?</h2>
        <p className={styles.ctaSubtitle}>
          Book your perfect car today and experience the freedom of the open road.
        </p>
        <Link to="/booking" className="button button--primary button--lg">
          Book Now
        </Link>
      </div>
    </section>
  );
}
