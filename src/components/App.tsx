import React, { useState } from "react";
import "../styles/App.css";
import Header from "./Header";
import Hero from "./Hero";
import CardsGrid from "./CardsGrid";
import InfoBlock from "./InfoBlock";
import Footer from "./Footer";
import PricingModal from "./PricingModal";

const App: React.FC = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const handleOpenBooking = () => {
    setIsBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingModalOpen(false);
  };

  return (
    <div className="app-wrapper">
      <Header onOpenBooking={handleOpenBooking} />
      <Hero onOpenBooking={handleOpenBooking} />

      <h2 className="section-title">
        <span>✨</span> Наши возможности
      </h2>
      <CardsGrid />

      <InfoBlock />
      <Footer />

      {/* Модальное окно бронирования */}
      {isBookingModalOpen && <PricingModal onClose={handleCloseBooking} />}
    </div>
  );
};

export default App;
