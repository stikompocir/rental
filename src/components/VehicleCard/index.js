import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export default function VehicleCard({ vehicle }) {
  return (
    <div className={`card-modern ${styles.vehicleCard}`}>
      <img src={vehicle.image} alt={vehicle.name} className={styles.vehicleImage} />
      <div className={styles.vehicleCardBody}>
        <h3 className={styles.vehicleName}>{vehicle.name}</h3>
        <p className={styles.vehicleBrand}>{vehicle.brand}</p>
        <div className={styles.vehiclePriceContainer}>
          <p className={styles.vehiclePrice}>Rp {vehicle.price.toLocaleString()}</p>
          <span className={styles.priceUnit}>/ hari</span>
        </div>
        <Link to={`/booking?vehicle=${vehicle.id}`} className={`button button--primary ${styles.bookButton}`}>
          Book Now
        </Link>
      </div>
    </div>
  );
}
