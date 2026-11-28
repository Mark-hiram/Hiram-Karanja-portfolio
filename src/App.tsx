/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactFooter } from './components/ContactFooter';
import { DoorsSection } from './components/DoorsSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MyStorySection } from './components/MyStorySection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { PullCordThemeSwitch } from './components/PullCordThemeSwitch';
import { RoomOverlay } from './components/RoomOverlay';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SkillsSection } from './components/SkillsSection';
import { CERTIFICATES, CertificateItem, DoorId } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const CUSTOM_CERTS_STORAGE_KEY = 'portfolio-custom-certificates-v1';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('portfolio-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [activeRoom, setActiveRoom] = useState<DoorId | null>(null);
  const [gallerySelectedIndex, setGallerySelectedIndex] = useState<number | null>(
    null
  );

  const [customCertificates, setCustomCertificates] = useState<CertificateItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(CUSTOM_CERTS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CertificateItem[]) : [];
    } catch {
      return [];
    }
  });

  const allCertificates = [...CERTIFICATES, ...customCertificates];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    window.localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CUSTOM_CERTS_STORAGE_KEY,
        JSON.stringify(customCertificates)
      );
    } catch {
      // Ignore storage quota errors for large files; stays in active session state
    }
  }, [customCertificates]);

  // Ensure ScrollTrigger positions recalculate after fonts load or layout settles
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }
    return () => window.removeEventListener('load', refresh);
  }, []);

  const handleOpenGalleryFromRoom = (index: number) => {
    setActiveRoom(null);
    setGallerySelectedIndex(index);
  };

  const handleAddCertificate = (cert: CertificateItem) => {
    setCustomCertificates((prev) => [cert, ...prev]);
  };

  const handleRemoveCertificate = (id: string) => {
    setCustomCertificates((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#12161F] transition-colors duration-300 dark:bg-[#0B0E14] dark:text-[#F1F4F9]">
      <ScrollProgressBar />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#1D4ED8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <PullCordThemeSwitch
        isDark={isDark}
        onToggle={() => setIsDark((prev) => !prev)}
      />

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <DoorsSection activeRoom={activeRoom} onOpenRoom={setActiveRoom} />
        <ProjectsSection />
        <SkillsSection />
        <CertificatesSection
          certificates={allCertificates}
          onAddCertificate={handleAddCertificate}
          onRemoveCertificate={handleRemoveCertificate}
        />
        <GallerySection
          selectedIndex={gallerySelectedIndex}
          onSelectIndex={setGallerySelectedIndex}
        />
        <MyStorySection />
      </main>

      <ContactFooter />

      <RoomOverlay
        activeRoom={activeRoom}
        onClose={() => setActiveRoom(null)}
        onSelectGalleryItem={handleOpenGalleryFromRoom}
        certificates={allCertificates}
        onAddCertificate={handleAddCertificate}
        onRemoveCertificate={handleRemoveCertificate}
      />
    </div>
  );
}
