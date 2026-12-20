import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutWithCredentials } from './components/AboutWithCredentials';
import { BookingModal } from './components/BookingModal';
import { IntakeFormModal } from './components/IntakeFormModal';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';

export function App() {
  // 'closed' | 'choose' | 'intake'
  const [modalStep, setModalStep] = useState('closed');
  const [selectedSessionType, setSelectedSessionType] = useState('consult');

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
