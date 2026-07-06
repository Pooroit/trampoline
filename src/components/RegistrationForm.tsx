import React, { useState } from "react";

interface RegistrationFormProps {
  onBack: () => void;
  onConfirm: (data: RegistrationData) => void;
  bookingSummary: {
    hall: string;
    date: string;
    time: string;
    tariff: string;
    price: string;
  };
}

interface RegistrationData {
  name: string;
  phone: string;
  email: string;
  guests: number;
  comment: string;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({
  onBack,
  onConfirm,
  bookingSummary,
}) => {
  const [formData, setFormData] = useState<RegistrationData>({
    name: "",
    phone: "",
    email: "",
    guests: 1,
    comment: "",
  });

  const [agreed, setAgreed] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (agreed && formData.name && formData.phone) {
      onConfirm(formData);
    }
  };

  return (
    <div className="step-content registration-step">
      <button className="back-btn" onClick={onBack}>
        ← Назад
      </button>
      <h3>Забронировать прыжок 🏀</h3>

      <div className="booking-summary">
        <div className="summary-item">
          <span className="summary-label">Зал:</span>
          <span className="summary-value">{bookingSummary.hall}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Дата:</span>
          <span className="summary-value">{bookingSummary.date}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Время:</span>
          <span className="summary-value">{bookingSummary.time}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Тариф:</span>
          <span className="summary-value">{bookingSummary.tariff}</span>
        </div>
        <div className="summary-item total">
          <span className="summary-label">Итого:</span>
          <span className="summary-value">{bookingSummary.price} ₽</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="registration-form">
        <div className="form-group">
          <label>Ваше имя *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Иван Иванов"
            required
          />
        </div>

        <div className="form-group">
          <label>Телефон *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+7 (999) 999-99-99"
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="ivan@mail.ru"
          />
        </div>

        <div className="form-group">
          <label>Количество гостей</label>
          <input
            type="number"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            min="1"
            max="20"
          />
        </div>

        <div className="form-group">
          <label>Комментарий</label>
          <textarea
            name="comment"
            value={formData.comment}
            onChange={handleChange}
            placeholder="Особые пожелания..."
            rows={3}
          />
        </div>

        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <span>
              Я принимаю условия{" "}
              <a href="#" target="_blank">
                пользовательского соглашения
              </a>
              и даю согласие на обработку персональных данных
            </span>
          </label>
        </div>

        <button
          type="submit"
          className="confirm-btn"
          disabled={!agreed || !formData.name || !formData.phone}
        >
          Забронировать 🚀
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
