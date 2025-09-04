import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: '24/7 Support',
    icon: '🚗',
    description: 'Round-the-clock customer service for all your rental needs.',
  },
  {
    title: 'Best Prices',
    icon: '💰',
    description: 'Competitive rates with no hidden fees. Get the best value for your money.',
  },
  {
    title: 'Premium Fleet',
    icon: '⭐',
    description: 'Well-maintained, modern vehicles from top manufacturers.',
  },
  {
    title: 'Easy Booking',
    icon: '📱',
    description: 'Simple online booking process. Reserve your car in minutes.',
  },
];

function Feature({icon, title, description}) {
  return (
    <div className={clsx('col col--3')}>
      <div className="text--center">
        <div className={styles.featureIcon}>{icon}</div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          <div className="col col--12">
            <h2 className="text--center margin-bottom--lg">
              Why Choose DriveEasy?
            </h2>
          </div>
        </div>
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
