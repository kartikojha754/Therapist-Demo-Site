import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BookingModal } from './components/BookingModal';
import { FaqSection } from './components/FaqSection';

export function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const handleOpenBooking = (initialType) => {
    console.log(`[MODEL2 Booking Modal Opened] trigger: "${initialType}"`);
    setSelectedOption(null);
    setIsBookingOpen(true);
  };

  const handleSelectOption = (option) => {
    console.log(`[MODEL2 Session Selected] type: "${option}"`);
    setSelectedOption(option);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedOption(null);
  };

  return (
    <div className="min-h-screen bg-mist text-spruce">
      <Navbar onOpenBooking={handleOpenBooking} />

      <main>
        <HeroSection onOpenBooking={handleOpenBooking} />
        <FaqSection />
      </main>

      <BookingModal
        isOpen={isBookingOpen}
        selectedOption={selectedOption}
        onSelectOption={handleSelectOption}
        onClose={handleCloseBooking}
      />
    </div>
  );
}

export default App;
