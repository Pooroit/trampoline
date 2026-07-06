import React, { useState } from "react";
import Modal from "./Modal";

interface HeaderProps {
  onOpenBooking?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const handleOpenPricingModal = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onOpenBooking) {
      onOpenBooking();
    } else {
      // fallback, если пропс не передан
      alert("Открытие бронирования");
    }
  };

  return (
    <header className="header">
      <div className="logo">
        <div className="logo-icon">⛹️</div>
        <div className="logo-text">
          Прыг<span>скок</span>
        </div>
      </div>
      <nav className="nav-links">
        <a href="#" id="openModal" onClick={handleOpenModal}>
          Залы
        </a>
        {isModalOpen && <Modal onClose={() => setIsModalOpen(false)} />}

        <a href="#" onClick={handleOpenPricingModal}>
          Цены
        </a>

        <a href="#info-block">Контакты</a>
      </nav>
    </header>
  );
};

export default Header;
