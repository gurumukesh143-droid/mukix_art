import React, { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { AboutSection } from './components/AboutSection';
import { AdminDashboard } from './components/AdminDashboard';
import { ContactSection } from './components/ContactSection';
import { CustomOrderSection } from './components/CustomOrderSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LegalPage } from './components/LegalPage';
import { PortfolioSection } from './components/PortfolioSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { WallPaintingSection } from './components/WallPaintingSection';
import {
  DEFAULT_STUDIO_SETTINGS,
  INITIAL_ARTWORKS,
  INITIAL_SERVICES,
  INITIAL_TESTIMONIALS,
} from './data/seedData';
import { auth } from './lib/firebase';
import { fetchStudioData } from './lib/studioService';
import {
  ActiveRoute,
  Artwork,
  ServiceCategory,
  StudioSettings,
  Testimonial,
} from './types';

function StudioApp(): React.ReactElement {
  const [route, setRoute] = useState<ActiveRoute>('home');
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [settings, setSettings] = useState<StudioSettings>(DEFAULT_STUDIO_SETTINGS);
  const [artworks, setArtworks] = useState<Artwork[]>(INITIAL_ARTWORKS);
  const [services, setServices] = useState<ServiceCategory[]>(INITIAL_SERVICES);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [hasRemoteArtworks, setHasRemoteArtworks] = useState(false);

  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [preselectedService, setPreselectedService] = useState('');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const refreshPublic = useCallback(async () => {
    const data = await fetchStudioData();
    setSettings(data.settings);
    setArtworks(data.artworks);
    setServices(data.services);
    setTestimonials(data.testimonials);
    setHasRemoteArtworks(data.hasRemoteArtworks);
  }, []);

  useEffect(() => {
    void refreshPublic();
  }, [refreshPublic]);

  useEffect(() => {
    const baseTitle = `${settings.brandName} – Custom Art, Portraits & Wall Painting Studio`;
    if (route === 'privacy') document.title = `Privacy Policy · ${settings.brandName}`;
    else if (route === 'terms') document.title = `Terms & Conditions · ${settings.brandName}`;
    else if (route === 'admin') document.title = `Studio Admin · ${settings.brandName}`;
    else document.title = baseTitle;
  }, [route, settings.brandName]);

  const scrollToSection = (sectionId: string) => {
    window.setTimeout(() => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleNavigate = (nextRoute: ActiveRoute, sectionId?: string) => {
    setRoute(nextRoute);
    if (nextRoute === 'home') {
      scrollToSection(sectionId || 'top');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleInquireService = (service: ServiceCategory, specificItem?: string) => {
    if (service.inquiryType === 'wall-painting') {
      scrollToSection('wall-painting');
      return;
    }
    setPreselectedService(specificItem || service.items[0] || 'Custom Canvas Painting');
    scrollToSection('custom-order');
  };

  const handleRequestSimilar = (art: Artwork) => {
    if (art.category === 'Wall Painting' || art.category === 'Murals') {
      scrollToSection('wall-painting');
      return;
    }
    const mapping: Record<Artwork['category'], string> = {
      Portraits: 'Realistic Portrait Drawing',
      'Canvas Painting': 'Custom Canvas Painting',
      'Wall Painting': 'Home Wall Painting',
      Murals: 'Traditional & Modern Murals',
      Sketches: 'Charcoal Sketch',
      'Digital Art': 'Digital Illustration',
    };
    setPreselectedService(mapping[art.category] || 'Custom Canvas Painting');
    scrollToSection('custom-order');
  };

  const featuredArtworks = artworks.filter((a) => a.featured);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141311]">
      <Header
        brandName={settings.brandName}
        activeRoute={route}
        onNavigate={handleNavigate}
      />

      {route === 'home' && (
        <main className="flex-1">
          <HeroSection
            settings={settings}
            featuredArtworks={featuredArtworks.length ? featuredArtworks : artworks}
            services={services}
            onExplore={() => scrollToSection('portfolio')}
            onBookCustom={() => scrollToSection('custom-order')}
            onSelectArtwork={(art) => setSelectedArtwork(art)}
            onSelectService={(svc) => scrollToSection(`service-${svc.categoryKey}`)}
          />

          <ServicesSection
            services={services}
            onInquireService={handleInquireService}
          />

          <PortfolioSection
            artworks={artworks}
            instagramHandle={settings.instagramHandle}
            selectedArtwork={selectedArtwork}
            onSelectArtwork={setSelectedArtwork}
            onRequestSimilar={handleRequestSimilar}
          />

          <CustomOrderSection
            preselectedService={preselectedService}
            whatsappNumber={settings.whatsappNumber}
          />

          <WallPaintingSection whatsappNumber={settings.whatsappNumber} />

          <AboutSection settings={settings} />

          <ReviewsSection testimonials={testimonials} />

          <ContactSection settings={settings} />
        </main>
      )}

      {(route === 'privacy' || route === 'terms') && (
        <LegalPage
          mode={route}
          settings={settings}
          onBack={() => handleNavigate('home', 'top')}
        />
      )}

      {route === 'admin' && (
        <AdminDashboard
          user={user}
          authReady={authReady}
          settings={settings}
          artworks={artworks}
          services={services}
          hasRemoteArtworks={hasRemoteArtworks}
          onRefreshPublic={refreshPublic}
          onBack={() => handleNavigate('home', 'top')}
        />
      )}

      <Footer
        settings={settings}
        services={services}
        onNavigate={handleNavigate}
      />

      {route === 'home' && (
        <FloatingWhatsApp
          whatsappNumber={settings.whatsappNumber}
          brandName={settings.brandName}
        />
      )}
    </div>
  );
}

export default function App(): React.ReactElement {
  return (
    <ErrorBoundary>
      <StudioApp />
    </ErrorBoundary>
  );
}
