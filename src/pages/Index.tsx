import { useState } from 'react';
import { Navbar } from '@/components/site/Navbar';
import { Hero } from '@/components/site/Hero';
import { About } from '@/components/site/About';
import { Story } from '@/components/site/Story';
import { Teach } from '@/components/site/Teach';
import { EventDetails } from '@/components/site/EventDetails';
import { Gallery } from '@/components/site/Gallery';
import { RegistrationModal } from '@/components/site/RegistrationModal';
import { Footer } from '@/components/site/Footer';

const Index = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar onRegisterClick={() => setShowModal(true)} />
      <main>
        <Hero onRegisterClick={() => setShowModal(true)} />
        <About />
        <Story />
        <Teach />
        <EventDetails />
        <Gallery />
      </main>
      <Footer />
      <RegistrationModal open={showModal} onOpenChange={setShowModal} />
    </div>
  );
};

export default Index;