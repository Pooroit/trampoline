import React, { useState } from "react";
import "../styles/Modal.css";

interface ModalProps {
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ onClose }) => {
  const [selectedHall, setSelectedHall] = useState<number | null>(null);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const halls = [
    {
      id: 1,
      name: "Прыг-скок Бутово",
      desc: "ЮЗАО, Венёвская ул., д.6, ТЦ Витте Молл, этаж 3",
      icon: "🏟️",
      image: "https://nebojump.ru/img/home/05/butovo.webp",
      metro: "м. Б-р. Адмирала Ушакова",
      time: "5 минут от метро",
    },
    {
      id: 2,
      name: "Прыг-скок Марьино",
      desc: "ЮВАО, Люблинская ул., д.153, ТРЦ Люблю Молл, этаж 2",
      icon: "🏟️",
      image: "https://nebojump.ru/img/home/05/bratislavskaya.webp",
      metro: "м. Братиславская",
      time: "7 минут от метро",
    },
    {
      id: 3,
      name: "Прыг-скок Крымская",
      desc: "ЮЗАО, Севастопольский просп. 11Е, ТЦ Капитолий, этаж 3",
      icon: "🏟️",
      image: "https://nebojump.ru/img/home/05/krym.webp",
      metro: "м. Крымская",
      time: "5 минут от метро",
    },
    {
      id: 4,
      name: "Прыг-скок Сокол",
      desc: "САО, Ленинградский просп., д.80, к. 11",
      icon: "🏟️",
      image: "https://nebojump.ru/img/home/05/sokol.webp",
      metro: "м. Сокол",
      time: "7 минут от метро",
    },
    {
      id: 5,
      name: "Прыг-скок Фили",
      desc: "ЗАО, Багратионовский пр-зд., д.5, ТЦ Филион, этаж 4",
      icon: "🏟️",
      image: "https://nebojump.ru/img/home/05/fili.webp",
      metro: "м. Фили",
      time: "3 минуты от метро",
    },
    {
      id: 6,
      name: "Прыг-скок Московский",
      desc: "1-ый микрорайон, д.58, НЕБО АРЕНА",
      icon: "🏟️",
      image: "https://nebojump.ru/img/home/05/msk.webp",
      metro: "г. Московский",
      time: "5 минут от метро",
    },
  ];

  const handleHallClick = (id: number) => {
    setSelectedHall(selectedHall === id ? null : id);
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content halls-modal">
        <button className="modal-close" onClick={onClose}>
          ×
        </button>
        <h2>🏟️ Наши залы</h2>
        <p className="modal-subtitle">
          6 развлекательных центров в Москве — легко добраться, не захочется
          уезжать!
        </p>

        <div className="halls-gallery">
          {halls.map((hall) => (
            <div
              key={hall.id}
              className={`hall-card ${selectedHall === hall.id ? "expanded" : ""}`}
              onClick={() => handleHallClick(hall.id)}
            >
              <div className="hall-image-wrapper">
                <img
                  src={hall.image}
                  alt={hall.name}
                  className="hall-image"
                  loading="lazy"
                />
                <div className="hall-badge">{hall.time}</div>
              </div>
              <div className="hall-info-bottom">
                <div className="hall-name">{hall.name}</div>
                <div className="hall-metro">🚇 {hall.metro}</div>
                <div className="hall-address">📍 {hall.desc}</div>
                {selectedHall === hall.id && (
                  <div className="hall-expanded-info">
                    <button className="hall-details-btn">Подробнее →</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Modal;
