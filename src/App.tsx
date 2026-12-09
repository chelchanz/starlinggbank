import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { JudulView } from './components/views/JudulView';
import { KesimpulanView } from './components/views/KesimpulanView';
import { PembahasanView } from './components/views/PembahasanView';
import { PendahuluanView } from './components/views/PendahuluanView';
import { SumberView } from './components/views/SumberView';
import { TeoriView } from './components/views/TeoriView';
import { NAV_ITEMS, ViewId } from './data/caseStudyData';

function getInitialViewFromHash(): ViewId {
  const hash = window.location.hash.replace('#', '') as ViewId;
  const isValid = NAV_ITEMS.some((item) => item.id === hash);
  return isValid ? hash : 'judul';
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>(getInitialViewFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveView(getInitialViewFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectView = (view: ViewId) => {
    setActiveView(view);
    if (window.location.hash !== `#${view}`) {
      window.history.pushState(null, '', `#${view}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
        <Header activeView={activeView} onSelectView={handleSelectView} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeView === 'judul' && (
                <JudulView onSelectView={handleSelectView} />
              )}
              {activeView === 'pendahuluan' && (
                <PendahuluanView onSelectView={handleSelectView} />
              )}
              {activeView === 'teori' && (
                <TeoriView onSelectView={handleSelectView} />
              )}
              {activeView === 'pembahasan' && (
                <PembahasanView onSelectView={handleSelectView} />
              )}
              {activeView === 'kesimpulan-dan-saran' && (
                <KesimpulanView onSelectView={handleSelectView} />
              )}
              {activeView === 'sumber' && (
                <SumberView onSelectView={handleSelectView} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onSelectView={handleSelectView} />
      </div>
    </MotionConfig>
  );
}
