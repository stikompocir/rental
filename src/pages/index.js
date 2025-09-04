import React from 'react';
import Layout from '@theme/Layout';
import Hero from '@site/src/components/Hero';
import Features from '@site/src/components/Features';
import VehicleGrid from '@site/src/components/VehicleGrid';
import Testimonials from '@site/src/components/Testimonials';
import CallToAction from '@site/src/components/CallToAction';

export default function Home() {
  return (
    <Layout
      title="Car Rental - Drive Easy"
      description="Premium car rental service with the best rates and customer service. Book your perfect vehicle today.">
      <Hero />
      <Features />
      <VehicleGrid />
      <Testimonials />
      <CallToAction />
    </Layout>
  );
}
