import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { InterestModal } from './components/InterestModal';
import { ScrollProgressBar } from './components/motion';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { AdminVolunteersPage } from './pages/AdminVolunteersPage';
import { ContactPage } from './pages/ContactPage';
import { EditionsPage } from './pages/EditionsPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { FounderPage } from './pages/FounderPage';
import { HomePage } from './pages/HomePage';
import { SpeakersPage } from './pages/SpeakersPage';
import { TracksPage } from './pages/TracksPage';
import { VolunteerPage } from './pages/VolunteerPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  const [interestOpen, setInterestOpen] = useState(false);
  const [interestTrack, setInterestTrack] = useState<string | undefined>(undefined);

  const openInterest = (track?: string) => {
    setInterestTrack(track);
    setInterestOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ScrollToTop />
      {!isAdminRoute && <ScrollProgressBar />}
      {!isAdminRoute && <Navbar />}

      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage onOpenInterest={openInterest} />} />
            <Route path="/about" element={<AboutPage onOpenInterest={() => openInterest()} />} />
            <Route
              path="/experience"
              element={<ExperiencePage onOpenInterest={() => openInterest()} />}
            />
            <Route path="/tracks" element={<TracksPage onOpenInterest={openInterest} />} />
            <Route path="/editions" element={<EditionsPage />} />
            <Route path="/volunteer" element={<VolunteerPage />} />
            <Route
              path="/speakers"
              element={<SpeakersPage onOpenInterest={() => openInterest()} />}
            />
            <Route
              path="/founder"
              element={<FounderPage onOpenInterest={() => openInterest()} />}
            />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin/volunteers" element={<AdminVolunteersPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      {!isAdminRoute && <Footer />}

      <InterestModal
        open={interestOpen}
        defaultTrack={interestTrack}
        onClose={() => setInterestOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
