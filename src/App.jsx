import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import Accommodation from './components/Accommodation';
import Restaurant from './components/Restaurant';
import Experiences from './components/Experiences';
import Highlights from './components/Highlights';
import Gallery from './components/Gallery';
import Destination from './components/Destination';
import BookingForm from './components/BookingForm';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';

export default function App() {
  const [selectedRoomForBooking, setSelectedRoomForBooking] = useState('');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleSelectRoom = (roomName) => {
    setSelectedRoomForBooking(roomName);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-warm-ivory text-deep-charcoal selection:bg-sandstone selection:text-deep-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-sandstone focus:text-deep-charcoal focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest"
        >
          Skip to main content
        </a>

        <Navbar isOverlayOpen={isLightboxOpen} />

        <main id="main-content" className="flex-1">
          <Hero />
          <Introduction />
          <Accommodation onSelectRoom={handleSelectRoom} />
          <Restaurant />
          <Experiences />
          <Highlights />
          <Gallery onLightboxToggle={setIsLightboxOpen} />
          <Destination />
          <BookingForm selectedRoom={selectedRoomForBooking} />
        </main>

        <Footer />
        <WhatsAppButton hidden={isLightboxOpen} />
      </div>
    </MotionConfig>
  );
}
