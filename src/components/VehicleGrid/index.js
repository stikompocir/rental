import React from 'react';
import VehicleCard from '../VehicleCard';
import { cars } from '@site/src/data/cars';
import styles from './styles.module.css';
import Link from '@docusaurus/Link';

export default function VehicleGrid() {
  const featuredCars = cars.slice(0, 4);

  return (
    <section className={`py-5 section-bg ${styles.vehicleGridSection}`}>
      <div className="container">
        <h2 className="text--center mb-4">Our Featured Vehicles</h2>
        <div className={`row ${styles.vehicleGrid}`}>
          {featuredCars.map((car) => (
            <div key={car.id} className="col col--3">
              <VehicleCard vehicle={car} />
            </div>
          ))}
        </div>
        <div className="text--center mt-4">
          <Link to="/cars" className="button button--outline button--lg">
            View All Cars
          </Link>
        </div>
      </div>
    </section>
  );
}
