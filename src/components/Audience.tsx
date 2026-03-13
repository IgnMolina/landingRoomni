import React from 'react';
import './Audience.css';
import audienceImg from '../assets/audience.png'; 

const Audience: React.FC = () => {
  return (
    <section className="audience-section">
      <div className="container">
        <div className="audience-content">
          
          {/* Columna de Texto */}
          <div className="audience-text">
            <h2>Diseñado para tu Crecimiento</h2>
            <p>
              Roomni no es solo para grandes cadenas. Hemos creado una solución flexible 
              que se adapta al tamaño y necesidades de tu alojamiento, permitiéndote 
              competir con los grandes usando tecnología de punta.
            </p>
            
            <div className="audience-list">
              <div className="audience-item">
                <span className="check-icon">✓</span>
                <div>
                  <h4>Hoteles Independientes y Boutique</h4>
                  <p>Moderniza tu gestión y ofrece una experiencia de lujo personalizada.</p>
                </div>
              </div>
              
              <div className="audience-item">
                <span className="check-icon">✓</span>
                <div>
                  <h4>Posadas y Hostales</h4>
                  <p>Controla la caja, cafetería e inventario en una sola plataforma simple.</p>
                </div>
              </div>
              
              <div className="audience-item">
                <span className="check-icon">✓</span>
                <div>
                  <h4>Administradores Remotos</h4>
                  <p>Gestiona múltiples propiedades desde tu casa u oficina sin estar presente.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Columna de Imagen */}
          <div className="audience-image">
             <img src={audienceImg} alt="Gestión de Hoteles Roomni" className="audience-img-element" />
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Audience;