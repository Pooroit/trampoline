import React, { useState } from "react";
import HallsMap from "./HallsMap";
import DateTimePicker from "./DateTimePicker";
import RegistrationForm from "./RegistrationForm";
import "../styles/PricingModal.css";

interface PricingModalProps {
  onClose: () => void;
}

type Step = "halls" | "tariffs" | "datetime" | "registration" | "success";

interface BookingData {
  hall: string;
  tariff: string;
  price: string;
  date: string;
  time: string;
  guestName: string;
  phone: string;
}

interface PricingModalProps {
  onClose: () => void;
  position?: "header" | "center";
}

const PricingModal: React.FC<PricingModalProps> = ({
  onClose,
  position = "center",
}) => {
  const [step, setStep] = useState<Step>("halls");
  const [bookingData, setBookingData] = useState<BookingData>({
    hall: "",
    tariff: "",
    price: "",
    date: "",
    time: "",
    guestName: "",
    phone: "",
  });

  // Тарифы
  const tariffs = [
    {
      id: 1,
      name: "Стандарт",
      price: "2 800",
      description: "Безлимитное посещение всех зон",
      guests: "1 гость",
    },
    {
      id: 2,
      name: "Семейный 3",
      price: "7 900",
      description: "Безлимитное посещение для троих",
      guests: "3 гостя",
      popular: true,
    },
    {
      id: 3,
      name: "Семейный 4",
      price: "10 000",
      description: "Безлимитное посещение для четверых",
      guests: "4 гостя",
    },
    {
      id: 4,
      name: "Экспресс",
      price: "7 000",
      description: "Проход без очереди",
      guests: "1 гость",
    },
  ];

  // Определяем порядок шагов
  const stepOrder: Step[] = [
    "halls",
    "tariffs",
    "datetime",
    "registration",
    "success",
  ];

  const handleHallSelect = (hall: any) => {
    setBookingData((prev) => ({ ...prev, hall: hall.name }));
    setStep("tariffs");
  };

  const handleTariffSelect = (tariff: any) => {
    setBookingData((prev) => ({
      ...prev,
      tariff: tariff.name,
      price: tariff.price,
    }));
    setStep("datetime");
  };

  const handleDateTimeSelect = (date: string, time: string) => {
    setBookingData((prev) => ({ ...prev, date, time }));
    setStep("registration");
  };

  const handleRegistrationConfirm = (data: any) => {
    setBookingData((prev) => ({
      ...prev,
      guestName: data.name,
      phone: data.phone,
    }));
    setStep("success");
  };

  const handleBack = () => {
    const currentIndex = stepOrder.indexOf(step);
    // Не даем вернуться назад с шага success и halls
    if (currentIndex > 0 && step !== "success") {
      setStep(stepOrder[currentIndex - 1]);
    }
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Проверка статуса шага
  const getStepStatus = (
    stepName: Step,
  ): "pending" | "active" | "completed" => {
    const currentIndex = stepOrder.indexOf(step);
    const stepIndex = stepOrder.indexOf(stepName);

    if (stepIndex < currentIndex) return "completed";
    if (stepIndex === currentIndex) return "active";
    return "pending";
  };

  // Рендер шагов
  const renderStep = () => {
    switch (step) {
      case "halls":
        return <HallsMap onSelect={handleHallSelect} onBack={onClose} />;

      case "tariffs":
        return (
          <div className="step-content">
            <button className="back-btn" onClick={handleBack}>
              ← Назад
            </button>
            <h3>Выберите тариф 💰</h3>
            <p className="step-subtitle">
              Зал: <strong>{bookingData.hall}</strong>
            </p>
            <div className="pricing-grid">
              {tariffs.map((tariff) => (
                <div
                  key={tariff.id}
                  className={`price-card ${tariff.popular ? "popular" : ""}`}
                  onClick={() => handleTariffSelect(tariff)}
                >
                  {tariff.popular && (
                    <div className="price-badge">🔥 Популярный</div>
                  )}
                  <div className="price-name">{tariff.name}</div>
                  <div className="price-amount">
                    {tariff.price} <span className="currency">₽</span>
                  </div>
                  <div className="price-desc">{tariff.description}</div>
                  <div className="price-guests">👤 {tariff.guests}</div>
                  <button className="select-btn">Выбрать →</button>
                </div>
              ))}
            </div>
          </div>
        );

      case "datetime":
        return (
          <DateTimePicker
            onSelect={handleDateTimeSelect}
            onBack={handleBack}
            selectedHall={bookingData.hall}
          />
        );

      case "registration":
        return (
          <RegistrationForm
            onBack={handleBack}
            onConfirm={handleRegistrationConfirm}
            bookingSummary={{
              hall: bookingData.hall,
              tariff: bookingData.tariff,
              price: bookingData.price,
              date: bookingData.date,
              time: bookingData.time,
            }}
          />
        );

      case "success":
        return (
          <div className="step-content success-step">
            <div className="success-icon">🎉</div>
            <h3>Бронирование подтверждено!</h3>
            <p className="success-message">
              Ваш прыжок в <strong>{bookingData.hall}</strong> забронирован!
            </p>
            <div className="booking-details">
              <div className="detail-item">
                <span>📅 Дата:</span>
                <span>{bookingData.date}</span>
              </div>
              <div className="detail-item">
                <span>⏰ Время:</span>
                <span>{bookingData.time}</span>
              </div>
              <div className="detail-item">
                <span>💰 Тариф:</span>
                <span>
                  {bookingData.tariff} - {bookingData.price} ₽
                </span>
              </div>
              <div className="detail-item">
                <span>👤 Гость:</span>
                <span>{bookingData.guestName}</span>
              </div>
            </div>
            <p className="success-note">
              📩 Мы отправили подтверждение на ваш телефон. Ждем вас с хорошим
              настроением! 🏀
            </p>
            <button className="confirm-btn" onClick={onClose}>
              Отлично! 👏
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  // Шаги для отображения прогресса
  const steps = ["halls", "tariffs", "datetime", "registration"];

  return (
    <div
      className={`pricing-modal-overlay ${position === "center" ? "overlay-center" : ""}`}
      onClick={handleOverlayClick}
    >
      <div className="pricing-modal-content">
        <button className="pricing-modal-close" onClick={onClose}>
          ×
        </button>

        {/* Прогресс-бар */}
        {step !== "success" && (
          <div className="step-progress">
            {steps.map((stepName, index) => {
              const status = getStepStatus(stepName as Step);
              return (
                <React.Fragment key={stepName}>
                  <div className={`step-dot ${status}`}>
                    <span>{index + 1}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`step-line ${status === "completed" ? "completed" : ""}`}
                    ></div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        )}

        {renderStep()}
      </div>
    </div>
  );
};

export default PricingModal;
