import React from "react";

interface Hall {
  id: number;
  name: string;
  icon: string;
  address: string;
  metro: string;
  coordinates: { lat: number; lng: number };
}

interface HallsMapProps {
  onSelect: (hall: Hall) => void;
  onBack: () => void;
}

const HallsMap: React.FC<HallsMapProps> = ({ onSelect, onBack }) => {
  const halls: Hall[] = [
    {
      id: 1,
      name: "Прыг-скок Бутово",
      icon: "🏟️",
      address: "Венёвская ул., д.6, ТЦ Витте Молл, этаж 3",
      metro: "м. Б-р. Адмирала Ушакова",
      coordinates: { lat: 55.545, lng: 37.546 },
    },
    {
      id: 2,
      name: "Прыг-скок Марьино",
      icon: "🏟️",
      address: "Люблинская ул., д.153, ТРЦ Люблю Молл, этаж 2",
      metro: "м. Братиславская",
      coordinates: { lat: 55.649, lng: 37.734 },
    },
    {
      id: 3,
      name: "Прыг-скок Крымская",
      icon: "🏟️",
      address: "Севастопольский просп. 11Е, ТЦ Капитолий, этаж 3",
      metro: "м. Крымская",
      coordinates: { lat: 55.668, lng: 37.583 },
    },
    {
      id: 4,
      name: "Прыг-скок Сокол",
      icon: "🏟️",
      address: "Ленинградский просп., д.80, к. 11",
      metro: "м. Сокол",
      coordinates: { lat: 55.804, lng: 37.514 },
    },
    {
      id: 5,
      name: "Прыг-скок Фили",
      icon: "🏟️",
      address: "Багратионовский пр-зд., д.5, ТЦ Филион, этаж 4",
      metro: "м. Фили",
      coordinates: { lat: 55.738, lng: 37.482 },
    },
  ];

  return (
    <div className="step-content">
      <button className="back-btn" onClick={onBack}>
        ← Назад
      </button>
      <h3>Выберите зал 🏟️</h3>
      <p className="step-subtitle">Нажмите на карточку для выбора</p>

      <div className="halls-grid">
        {halls.map((hall) => (
          <div
            key={hall.id}
            className="hall-card"
            onClick={() => onSelect(hall)}
          >
            <div className="hall-icon">{hall.icon}</div>
            <div className="hall-info">
              <div className="hall-name">{hall.name}</div>
              <div className="hall-metro">🚇 {hall.metro}</div>
              <div className="hall-address">📍 {hall.address}</div>
            </div>
            <div className="hall-select-btn">Выбрать →</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HallsMap;
