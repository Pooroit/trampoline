import React from "react";

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="logo">
        <div className="logo-icon">⛹️</div>
        <div className="logo-text">
          Прыг<span>скок</span>
        </div>
      </div>
      <nav className="nav-links">
        <a href="#">Залы</a>
        <a href="#">Расписание</a>
        <a href="#">Цены</a>
        <a href="#">Контакты</a>
      </nav>
    </header>
  );
};

export default Header;
