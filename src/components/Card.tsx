import React from "react";

interface CardProps {
  icon: string;
  title: string;
  desc: string;
}

const Card: React.FC<CardProps> = ({ icon, title, desc }) => {
  return (
    <div className="card">
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
};

export default Card;
