import React from "react";

interface HeroProps {
  onOpenBooking?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const handleBooking = (): void => {
    if (onOpenBooking) {
      onOpenBooking();
    } else {
      alert("🎪 Спасибо! Мы свяжемся с вами для бронирования!");
    }
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Взлетай <span className="highlight">выше</span> облаков
        </h1>
        <p className="hero-sub">
          Батутный центр для детей и взрослых. Прыжки, фитнес, веселье и
          безопасность — всё в одном месте.
        </p>
        <button className="hero-btn" onClick={handleBooking}>
          Забронировать прыжок
        </button>
      </div>
      <div className="hero-image">🤸‍♂️</div>
    </section>
  );
};

export default Hero;
