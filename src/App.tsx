/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { ChristmasEffects } from './components/ChristmasEffects';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { InteractionLayer } from './components/InteractionLayer';
import { ScrollChrome } from './components/ScrollChrome';
import { QAZS_EASE } from './components/ScrollMotion';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { WorkPage } from './pages/WorkPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { PricingPage } from './pages/PricingPage';
import { TeamPage } from './pages/TeamPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  const location = useLocation();
  const [routePulseKey, setRoutePulseKey] = useState<number>(0);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    setRoutePulseKey((prev) => prev + 1);
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#080E1B] text-white selection:bg-[#3478F6]/30 selection:text-white">
        {/* Skip-to-content accessibility link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#3478F6] focus:text-white focus:text-sm"
        >
          Skip to main content
        </a>

        {/* Subtle Non-Blocking Top-Edge Route Transition Sweep */}
        <AnimatePresence>
          {routePulseKey > 1 && (
            <motion.div
              key={routePulseKey}
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0.95 }}
              animate={{ scaleX: 1, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.52, ease: QAZS_EASE }}
              className="pointer-events-none fixed top-0 left-0 right-0 h-[2px] origin-left z-[65] bg-gradient-to-r from-[#3478F6] via-[#59A5FF] to-white/90"
            />
          )}
        </AnimatePresence>

        <ChristmasEffects />
        <ScrollChrome />
        <InteractionLayer />
        <Navbar />

        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            id="main-content"
            className="flex-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: QAZS_EASE }}
          >
            <Routes location={location}>
              {/* Main Pages */}
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/work/:slug" element={<ProjectDetailPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* All 12 Individual Service Detail Pages */}
              <Route
                path="/services/website-development"
                element={<ServiceDetailPage slug="website-development" />}
              />
              <Route
                path="/services/business-website"
                element={<ServiceDetailPage slug="business-website" />}
              />
              <Route
                path="/services/ecommerce"
                element={<ServiceDetailPage slug="ecommerce" />}
              />
              <Route
                path="/services/web-application-development"
                element={<ServiceDetailPage slug="web-application-development" />}
              />
              <Route
                path="/services/mobile-app-development"
                element={<ServiceDetailPage slug="mobile-app-development" />}
              />
              <Route
                path="/services/ui-ux-design"
                element={<ServiceDetailPage slug="ui-ux-design" />}
              />
              <Route
                path="/services/ai-automation"
                element={<ServiceDetailPage slug="ai-automation" />}
              />
              <Route
                path="/services/branding"
                element={<ServiceDetailPage slug="branding" />}
              />
              <Route
                path="/services/seo"
                element={<ServiceDetailPage slug="seo" />}
              />
              <Route
                path="/services/maintenance"
                element={<ServiceDetailPage slug="maintenance" />}
              />
              <Route
                path="/services/api-integration"
                element={<ServiceDetailPage slug="api-integration" />}
              />
              <Route
                path="/services/custom-software"
                element={<ServiceDetailPage slug="custom-software" />}
              />

              {/* Legal Pages */}
              <Route path="/privacy" element={<LegalPage docId="privacy" />} />
              <Route path="/terms" element={<LegalPage docId="terms" />} />
              <Route path="/cookies" element={<LegalPage docId="cookies" />} />

              {/* Fallback 404 */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.main>
        </AnimatePresence>

        <Footer />
      </div>
    </MotionConfig>
  );
}

