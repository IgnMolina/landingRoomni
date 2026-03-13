import React from 'react';
import logo from '../assets/roomni-logo.png'; 
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <header className="hero-section">
      
      {/* Eliminamos el <nav> completamente */}

      <div className="container hero-container">
        
        {/* IZQUIERDA: Logo */}
        <div className="hero-visual-left">
           <img src={logo} alt="Roomni Logo" className="hero-logo" />
        </div>

        {/* DERECHA: Texto */}
        <div className="hero-content-right">
           <h1 className="hero-title">
             El control total de tu hotel, simplificado.
           </h1>
           <p className="hero-subtitle">
             Gestiona reservas, limpieza y caja desde una única plataforma en la nube.
           </p>
           <div className="hero-actions">
              <a href="#contacto" className="btn-primary">Solicitar Demo</a>
           </div>
        </div>

      </div>

      {/* --- LAS CAPAS DE OLAS DE COLORES (Layered Waves) --- */}
      <div className="waves-container">
          
          {/* Ola 1: Turquesa */}
          <svg className="wave-layer wave-turquoise" viewBox="0 0 1440 320" preserveAspectRatio="none">
              <path fill="#58B0B0" fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>

          {/* Ola 2: Azul Petróleo */}
          <svg className="wave-layer wave-primary" viewBox="0 0 1440 320" preserveAspectRatio="none">
              <path fill="#0F4C5C" fillOpacity="1" d="M0,256L48,245.3C96,235,192,213,288,218.7C384,224,480,256,576,261.3C672,267,768,245,864,229.3C960,213,1056,203,1152,213.3C1248,224,1344,256,1392,272L1440,288L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>

      </div>
    </header>
  );
};

export default Hero;