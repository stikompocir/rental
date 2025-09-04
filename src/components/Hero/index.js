import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export default function Hero() {
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <div className="row">
          <div className="col col--6">
            <h1 className="hero__title">
              Find Your Perfect Rental Car
            </h1>
            <p className="hero__subtitle">
              Premium vehicles, unbeatable prices, and exceptional service. 
              Your journey starts here.
            </p>
            <div className={styles.buttons}>
              <Link
                className="button button--secondary button--lg"
                to="/booking">
                Book Now
              </Link>
              <Link
                className="button button--outline button--lg"
                to="/services/fleet">
                View Fleet
              </Link>
            </div>
          </div>
          <div className="col col--6">
            <div className={styles.heroImage}>
              <img 
                src="/img/hero-car.png" 
                alt="Premium rental car"
                className={styles.heroImageImg}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
