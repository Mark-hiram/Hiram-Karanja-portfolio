/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BackToTopButton } from './components/BackToTopButton';
import { BookingModal } from './components/BookingModal';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactFooter } from './components/ContactFooter';
import { ContactSection } from './components/ContactSection';
import { DoorsSection } from './components/DoorsSection';
import { FaqSection } from './components/FaqSection';
import { FeedbackSection } from './components/FeedbackSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MyStorySection } from './components/MyStorySection';
import { Navbar } from './components/Navbar';
import { PullCordThemeSwitch } from './components/PullCordThemeSwitch';
import { RoomOverlay } from './components/RoomOverlay';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { WhyBookMeSection } from './components/WhyBookMeSection';
import { useLanguage } from './context/LanguageContext';
import { BookingServiceKey, CERTIFICATES, DoorId } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function getRoomFromLocation(): DoorId | null {
  if (typeof window === 'undefined') return null;
  const { pathname, hash } = window.location;
  const normalizedPath = pathname.replace(/\/+$/, '');
  if (
    normalizedPath === '/projects' ||
    hash === '#projects' ||
    hash === '#/projects'
  ) {
    return 'projects';
  }
  return null;
}

export default function App() {
  const { t } = useLanguage();
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('portfolio-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [activeRoom, setActiveRoom] = useState<DoorId | null>(() =>
    getRoomFromLocation()
  );
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState<BookingServiceKey | ''>('');
  const [backToTopVisible, setBackToTopVisible] = useState(false);
  const [gallerySelectedIndex, setGallerySelectedIndex] = useState<number | null>(
    null
  );

  const handleOpenBooking = (service?: BookingServiceKey) => {
    setBookingService(service ?? '');
    setBookingOpen(true);
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    window.localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Ensure ScrollTrigger positions recalculate after fonts load or layout settles
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }
    return () => {
      window.removeEventListener('load', refresh);
    };
  }, []);

  // Sync direct links, refresh, and browser Back/Forward for the My Projects page
  useEffect(() => {
    const syncFromUrl = () => {
      const urlRoom = getRoomFromLocation();
      setActiveRoom((prev) => {
        if (urlRoom === 'projects') return 'projects';
        return prev === 'projects' ? null : prev;
      });
    };

    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  const handleOpenRoom = (roomId: DoorId) => {
    setActiveRoom(roomId);
    if (roomId === 'projects' && typeof window !== 'undefined') {
      if (window.location.hash !== '#projects') {
        window.history.pushState(null, '', '#projects');
      }
    }
  };

  const handleCloseRoom = () => {
    const wasProjects = activeRoom === 'projects';
    setActiveRoom(null);

    if (wasProjects && typeof window !== 'undefined') {
      const normalizedPath = window.location.pathname.replace(/\/+$/, '');
      if (normalizedPath === '/projects') {
        window.history.replaceState(null, '', '/#doors');
      } else if (
        window.location.hash === '#projects' ||
        window.location.hash === '#/projects'
      ) {
        window.history.pushState(null, '', '#doors');
      }
      window.requestAnimationFrame(() => {
        document.getElementById('doors')?.scrollIntoView({ behavior: 'auto' });
      });
    }
  };

  const handleOpenGalleryFromRoom = (index: number) => {
    setActiveRoom(null);
    setGallerySelectedIndex(index);
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#12161F] transition-colors duration-300 dark:bg-[#0B0E14] dark:text-[#F1F4F9]">
      <ScrollProgressBar />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#1D4ED8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.skipToContent}
      </a>

      <PullCordThemeSwitch
        isDark={isDark}
        onToggle={() => setIsDark((prev) => !prev)}
      />

      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        onOpenProjects={() => handleOpenRoom('projects')}
      />

      <main id="main-content">
        <HeroSection onOpenBooking={() => handleOpenBooking()} />
        <DoorsSection activeRoom={activeRoom} onOpenRoom={handleOpenRoom} />
        <SkillsSection />
        <CertificatesSection certificates={CERTIFICATES} />
        <GallerySection
          selectedIndex={gallerySelectedIndex}
          onSelectIndex={setGallerySelectedIndex}
        />
        <MyStorySection />
        <ServicesSection onOpenBooking={handleOpenBooking} />
        <FaqSection />
        <WhyBookMeSection onOpenBooking={() => handleOpenBooking()} />
        <ContactSection onOpenBooking={() => handleOpenBooking()} />
        <FeedbackSection />
      </main>

      <ContactFooter onOpenProjects={() => handleOpenRoom('projects')} />

      <BackToTopButton onVisibilityChange={setBackToTopVisible} />

      <BookingModal
        isOpen={bookingOpen}
        initialService={bookingService}
        onClose={() => {
          setBookingOpen(false);
          setBookingService('');
        }}
      />

      <RoomOverlay
        activeRoom={activeRoom}
        onClose={handleCloseRoom}
        onSelectGalleryItem={handleOpenGalleryFromRoom}
        certificates={CERTIFICATES}
      />

      <FloatingWhatsAppButton
        stackAboveBackToTop={backToTopVisible && activeRoom === null}
        hiddenByModal={bookingOpen || gallerySelectedIndex !== null}
      />
    </div>
  );
}
