import React from 'react';
import Hero from './components/Hero';
import WhyRoomni from './components/WhyRoomni'; // Nuevo componente conceptual
import Benefits from './components/Benefits';   // Lista de beneficios
import Audience from './components/Audience';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Hero />
      
      <WhyRoomni />
      
      <Benefits />
      
      <Audience />
      
      {/* 5. Contacto y Footer */}
      <Contact />
    </div>
  )
}

export default App;