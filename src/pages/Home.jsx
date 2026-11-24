import React from 'react';
import SEO from '../components/SEO.jsx';
import Hero from '../components/Hero.jsx';
import FeaturedIn from '../components/FeaturedIn.jsx';
import Features from '../components/Features.jsx';
import Services from '../components/Services.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import Testimonials from '../components/Testimonials.jsx';
import FAQ from '../components/FAQ.jsx';
import DownloadCTA from '../components/DownloadCTA.jsx';

export default function Home() {
  return (
    <main>
      <SEO
        title="Visvasa Home | On-Demand Home Services &amp; Verified House Help in Jaipur"
        description="Book background-verified home cleaning, kitchen prep, dusting &amp; mopping, bathroom cleaning, and hourly domestic assistance in Jaipur in 15 minutes. 100% trusted professionals, upfront pricing."
        canonical="/"
        keywords="Visvasa Home, home services Jaipur, house cleaning Jaipur, maid service Jaipur, deep cleaning Jaipur, instant house help, Vaishali Nagar, Mansarovar, Malviya Nagar"
      />
      <Hero />
      <FeaturedIn />
      <Features />
      <Services />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <DownloadCTA />
    </main>
  );
}
