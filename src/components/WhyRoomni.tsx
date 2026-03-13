import React from 'react';
import './WhyRoomni.css';

const WhyRoomni: React.FC = () => {
  return (
    <section className="why-section" id="features">
      <div className="container">
        
        <div className="section-header">
          <h2>¿Por qué elegir Roomni?</h2>
          <p>
            Creamos un ecosistema donde la potencia de la nube se encuentra con la simplicidad que tu equipo necesita.
          </p>
        </div>

        <div className="why-grid">
          
          {/* 1. Nube (Icono Cloud) */}
          <div className="concept-card">
            <div className="icon-wrapper">
               {/* SVG NUBE */}
               <svg className="icon-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" fillOpacity="0.1" fill="currentColor"/>
                  <path d="M7 16C5.89543 16 5 15.1046 5 14C5 12.8954 5.89543 12 7 12H8.5C8.5 10.067 10.067 8.5 12 8.5C13.5857 8.5 14.9247 9.55592 15.35 11H16C17.6569 11 19 12.3431 19 14C19 15.6569 17.6569 17 16 17H7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
               </svg>
            </div>
            <h3>100% en la Nube</h3>
            <p>
              Olvídate de servidores y backups. Accede a tu hotel desde el celular, la tablet o la compu. Tu negocio te sigue a donde vayas.
            </p>
          </div>

          {/* 2. Facilidad (Icono Rayo) */}
          <div className="concept-card">
             <div className="icon-wrapper">
               {/* SVG RAYO */}
               <svg className="icon-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13 3L4 14H11L9 21L18 10H11L13 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
               </svg>
            </div>
            <h3>Ágil capacitacion</h3>
            <p>
              Borramos la complejidad. Una interfaz tan visual e intuitiva que tu equipo la usará con la misma naturalidad que sus apps favoritas.
            </p>
          </div>

          {/* 3. Planes (Icono Target/Objetivo) */}
          <div className="concept-card">
            <div className="icon-wrapper">
               {/* SVG TARGET */}
               <svg className="icon-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="12" r="3" fill="currentColor"/>
                  <path d="M12 3V5M12 19V21M3 12H5M19 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
               </svg>
            </div>
            <h3>Planes a Tu Medida</h3>
            <p>
              No hay soluciones únicas. Tenemos planes específicos para pequeños Hostales y otros para grandes Hoteles. Paga solo por lo que necesitas hoy.
            </p>
          </div>

          {/* 4. Omni (Icono Infinito/Conexión) */}
          <div className="concept-card">
            <div className="icon-wrapper">
               {/* SVG OMNI (Infinito) */}
               <svg className="icon-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.1781 8C19.835 8 21.1781 9.34315 21.1781 11C21.1781 12.6569 19.835 14 18.1781 14C16.5213 14 15.1781 12.6569 15.1781 11C15.1781 9.34315 16.5213 8 18.1781 8ZM5.82192 8C7.47877 8 8.82192 9.34315 8.82192 11C8.82192 12.6569 7.47877 14 5.82192 14C4.16507 14 2.82192 12.6569 2.82192 11C2.82192 9.34315 4.16507 8 5.82192 8Z" fill="currentColor" fillOpacity="0.2"/>
                  <path d="M8 11C8 12.6569 6.65685 14 5 14C3.34315 14 2 12.6569 2 11C2 9.34315 3.34315 8 5 8C6.65685 8 8 9.34315 8 11ZM8 11L16 11M16 11C16 12.6569 17.3431 14 19 14C20.6569 14 22 12.6569 22 11C22 9.34315 20.6569 8 19 8C17.3431 8 16 9.34315 16 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
               </svg>
            </div>
            <h3>El Factor Omni</h3>
            <p>
              Hacemos honor a nuestro nombre (Omni = Todo). No solo gestionas camas: integramos Web, QRs y Cafetería en un solo pulso.
            </p>
          </div>

        </div>
      </div>

      <div className="why-wave-bottom">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

    </section>
  );
};

export default WhyRoomni;