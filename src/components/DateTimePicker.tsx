import React, { useState } from "react";

interface DateTimePickerProps {
  onSelect: (date: string, time: string) => void;
  onBack: () => void;
  selectedHall: string;
}

const DateTimePicker: React.FC<DateTimePickerProps> = ({
  onSelect,
  onBack,
  selectedHall,
}) => {
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");

  const dates = [
    "2026-07-08",
    "2026-07-09",
    "2026-07-10",
    "2026-07-11",
    "2026-07-12",
    "2026-07-13",
    "2026-07-14",
  ];

  const timeSlots = [
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00",
  ];

  const handleSubmit = () => {
    if (selectedDate && selectedTime) {
      onSelect(selectedDate, selectedTime);
    }
  };

  const getDayName = (dateStr: string) => {
    const date = new Date(dateStr);
    const days = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
    return days[date.getDay()];
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getDate()} ${["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"][date.getMonth()]}`;
  };

  return (
    <div className="step-content">
      <button className="back-btn" onClick={onBack}>
        ← Назад
      </button>
      <h3>Выберите дату и время 📅</h3>
      <p className="step-subtitle">
        Зал: <strong>{selectedHall}</strong>
      </p>

      <div className="date-grid">
        {dates.map((date) => (
          <div
            key={date}
            className={`date-card ${selectedDate === date ? "active" : ""}`}
            onClick={() => setSelectedDate(date)}
          >
            <div className="date-day">{getDayName(date)}</div>
            <div className="date-number">{formatDate(date)}</div>
          </div>
        ))}
      </div>

      {selectedDate && (
        <div className="time-grid">
          <p className="time-label">Выберите время:</p>
          <div className="time-slots">
            {timeSlots.map((time) => (
              <div
                key={time}
                className={`time-slot ${selectedTime === time ? "active" : ""}`}
                onClick={() => setSelectedTime(time)}
              >
                {time}
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        className="next-btn"
        onClick={handleSubmit}
        disabled={!selectedDate || !selectedTime}
      >
        Далее →
      </button>
    </div>
  );
};

export default DateTimePicker;
