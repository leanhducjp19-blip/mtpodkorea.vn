import { AnimatePresence, motion } from 'framer-motion';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { StudioLoader } from './components/layout/StudioLoader';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ArchivePage } from './pages/ArchivePage';
import { CatalogDetailPage } from './pages/CatalogDetailPage';
import { JuiceBrandPage } from './pages/JuiceBrandPage';
import { JuiceFlavorDetailPage } from './pages/JuiceFlavorDetailPage';
import { PodBrandPage } from './pages/PodBrandPage';
import { PodModelDetailPage } from './pages/PodModelDetailPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  const location = useLocation();

  return (
    <>
      <StudioLoader />
      <Layout>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/gioi-thieu" element={<AboutPage />} />
              <Route path="/thu-vien" element={<ArchivePage />} />
              <Route path="/thu-vien/:id" element={<CatalogDetailPage />} />
              <Route path="/juice/:brandSlug" element={<JuiceBrandPage />} />
              <Route path="/juice/:brandSlug/:flavorSlug" element={<JuiceFlavorDetailPage />} />
              <Route path="/pod/:brandSlug" element={<PodBrandPage />} />
              <Route path="/pod/:brandSlug/:modelSlug" element={<PodModelDetailPage />} />
              <Route path="/tin-tuc" element={<Navigate to="/" replace />} />
              <Route path="/tin-tuc/*" element={<Navigate to="/" replace />} />
              <Route path="/lien-he" element={<ContactPage />} />
              <Route path="/quan-tri" element={<AdminPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </Layout>
    </>
  );
}

export default App;
