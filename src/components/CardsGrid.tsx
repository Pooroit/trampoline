import React from "react";
import Card from "./Card";

interface Feature {
  icon: string;
  title: string;
  desc: string;
}

const features: Feature[] = [
  {
    icon: "🏀",
    title: "Зона фристайла",
    desc: "Профессиональные батуты с мягкими бортами для трюков.",
  },
  {
    icon: "🧘",
    title: "Фитнес-прыжки",
    desc: "Интенсивные тренировки для тонуса и кардио.",
  },
  {
    icon: "👶",
    title: "Детский уголок",
    desc: "Маленькие батуты и мягкие кубы для самых маленьких.",
  },
  {
    icon: "🎉",
    title: "Дни рождения",
    desc: "Праздничные программы с аниматорами и сладким столом.",
  },
];

const CardsGrid: React.FC = () => {
  return (
    <div className="cards-grid">
      {features.map((feature, index) => (
        <Card
          key={index}
          icon={feature.icon}
          title={feature.title}
          desc={feature.desc}
        />
      ))}
    </div>
  );
};

export default CardsGrid;
