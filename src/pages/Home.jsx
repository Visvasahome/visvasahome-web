import React from 'react';
import SEO from '../components/SEO.jsx';
import Hero from '../components/Hero.jsx';
import FeaturedIn from '../components/FeaturedIn.jsx';
import Features from '../components/Features.jsx';
import Services from '../components/Services.jsx';
import HomeSeoGeoSection from '../components/HomeSeoGeoSection.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import Testimonials from '../components/Testimonials.jsx';
import FAQ from '../components/FAQ.jsx';
import DownloadCTA from '../components/DownloadCTA.jsx';

export default function Home() {
  return (
    <main>
      <SEO
        title="VisvasaHome | Trusted Home Services & Construction in Jaipur"
        description="Find trusted home services in Jaipur with VisvasaHome. Book electricians, plumbers, carpenters, AC repair, cleaning and skilled construction professionals for your home."
        canonical="/"
        keywords="home services in Jaipur, home maintenance services Jaipur, electrician in Jaipur, plumber in Jaipur, AC repair in Jaipur, carpenter in Jaipur, home cleaning services Jaipur, home construction contractors Jaipur, Vaishali Nagar, Mansarovar, Malviya Nagar"
      />
      <Hero />
      <FeaturedIn />
      <Features />
      <Services />
      <HomeSeoGeoSection />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <DownloadCTA />
    </main>
  );
}
