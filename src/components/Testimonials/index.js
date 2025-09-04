import React from 'react';
import styles from './styles.module.css';

const testimonialList = [
  {
    name: 'Budi Santoso',
    avatar: 'https://i.pravatar.cc/150?u=budi',
    testimonial: 'Pelayanan sangat memuaskan! Mobilnya bersih dan nyaman. Proses booking juga cepat dan mudah. Pasti akan sewa di sini lagi untuk liburan selanjutnya.',
  },
  {
    name: 'Citra Lestari',
    avatar: 'https://i.pravatar.cc/150?u=citra',
    testimonial: 'Harga sewanya sangat terjangkau, apalagi dengan kualitas mobil yang diberikan. Customer service-nya juga ramah dan sangat membantu. Recommended!',
  },
  {
    name: 'Agus Wijaya',
    avatar: 'https://i.pravatar.cc/150?u=agus',
    testimonial: 'Pilihan mobilnya banyak dan bervariasi. Saya bisa dapat mobil yang pas untuk kebutuhan keluarga. Perjalanan jadi lebih menyenangkan. Terima kasih DriveEasy!',
  },
];

function TestimonialCard({ name, avatar, testimonial }) {
  return (
    <div className={`card-modern ${styles.testimonialCard}`}>
      <div className={styles.testimonialHeader}>
        <img src={avatar} alt={name} className={styles.testimonialAvatar} />
        <h3 className={styles.testimonialName}>{name}</h3>
      </div>
      <p className={styles.testimonialText}>\"{testimonial}\"</p>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className={styles.testimonialsSection}>
      <div className="container">
        <h2 className="text--center mb-4">What Our Customers Say</h2>
        <div className="row">
          {testimonialList.map((testimonial, idx) => (
            <div key={idx} className="col col--4">
              <TestimonialCard {...testimonial} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
