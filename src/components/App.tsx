import React from "react";
import "../styles/App.css";
import Header from "./Header";
import Hero from "./Hero";
import CardsGrid from "./CardsGrid";
import InfoBlock from "./InfoBlock";
import Footer from "./Footer";

const App: React.FC = () => {
  return (
    <div className="app-wrapper">
      <Header />
      <Hero />

      <h2 className="section-title">
        <span>✨</span> Наши возможности
      </h2>
      <CardsGrid />

      <InfoBlock />
      <Footer />
    </div>
  );
};

export default App;
