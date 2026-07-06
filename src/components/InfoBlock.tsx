import React from "react";

const InfoBlock: React.FC = () => {
  return (
    <div className="info-block" id="info-block">
      <div className="info-item">
        <span className="emoji-big">🕒</span>
        <div className="text">
          <strong>Ежедневно</strong> 09:00 – 22:00
        </div>
      </div>
      <div className="info-item">
        <span className="emoji-big">📍</span>
        <div className="text">
          <strong>Москва, ул. Спортивная 15</strong> м. Динамо
        </div>
      </div>
      <div className="info-item">
        <span className="emoji-big">📞</span>
        <div className="text">
          <strong>+7 (999) 123-45-67</strong> звоните!
        </div>
      </div>
    </div>
  );
};

export default InfoBlock;
