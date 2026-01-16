import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import MenuSection from '@/components/MenuSection';
import ReservationSection from '@/components/ReservationSection';
import TeamSection from '@/components/TeamSection';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Header />
      <HeroSection />
      <MenuSection />
      <TeamSection />
      <ReservationSection />
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;
