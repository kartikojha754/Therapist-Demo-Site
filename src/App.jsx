import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutWithCredentials } from './components/AboutWithCredentials';
import { BookingModal } from './components/BookingModal';
import { IntakeFormModal } from './components/IntakeFormModal';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';
import { AdminLayout } from './admin/AdminLayout';

function isAdminPath() {
  if (typeof window === 'undefined') return false;
  return window.location.pathname === '/admin';
}

export function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(isAdminPath);
  // 'closed' | 'choose' | 'intake'
  const [modalStep, setModalStep] = useState('closed');
  const [selectedSessionType, setSelectedSessionType] = useState('consult');

  useEffect(() => {
    const handlePopState = () => {
      setIsAdminRoute(isAdminPath());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToLiveSite = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
  };

  if (isAdminRoute) {
    return (
      <AdminLayout
        onBackToSite={navigateToLiveSite}
        onLogout={() => {
          console.log('[Admin] Log Out clicked (preview mode)');
          navigateToLiveSite();
        }}
      />
    );
  }

  const handleOpenBooking = (initialType) => {
    console.log(`[MODEL2 Booking Modal Opened] trigger: "${initialType}"`);
    setModalStep('choose');
  };

  const handleSelectOption = (option) => {
    console.log(`[MODEL2 Session Selected] type: "${option}"`);
    setSelectedSessionType(option);
    setModalStep('intake');
  };

  const handleBackToSchedule = () => {
    setModalStep('choose');
  };

  const handleOpenIntake = (sessionType) => {
    setSelectedSessionType(sessionType);
    setModalStep('intake');
  };

  const handleCloseAll = () => {
    setModalStep('closed');
  };

  return (
    <div className="min-h-screen bg-mist text-spruce">
      <Navbar onOpenBooking={handleOpenBooking} />

      <main>
        <HeroSection onOpenBooking={handleOpenBooking} />
        <AboutWithCredentials onOpenBooking={handleOpenBooking} />
        <FaqSection />
      </main>

      <Footer onOpenBooking={handleOpenBooking} />

      <BookingModal
        isOpen={modalStep === 'choose'}
        onSelectOption={handleSelectOption}
        onClose={handleCloseAll}
      />

      <IntakeFormModal
        isOpen={modalStep === 'intake'}
        sessionType={selectedSessionType}
        onBack={handleBackToSchedule}
        onClose={handleCloseAll}
      />

      <ChatWidget
        onOpenSchedule={() => handleOpenBooking('chat')}
        onOpenIntake={handleOpenIntake}
      />
    </div>
  );
}

export default App;
