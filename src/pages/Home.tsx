import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import StatsBar from '../components/StatsBar';
import ChatPreview from '../components/ChatPreview';
import Features from '../components/Features';
import Security from '../components/Security';
import Premium from '../components/Premium';
import HelpSection from '../components/HelpSection';
import Roadmap from '../components/Roadmap';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-[var(--cream)]">
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <ChatPreview />
        <Features />
        <Security />
        <Premium />
        <HelpSection />
        <Roadmap />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
