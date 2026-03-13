import React from 'react';
import './Benefits.css';

const Benefits: React.FC = () => {
  
  const benefitsList = [
    "Modernización Tecnológica",
    "Automatización de tareas manuales para reducir errores",
    "Interfaz intuitiva que reduce el tiempo de capacitación",
    "Generación automática de reportes y análisis",
    "Integración flexible con pasarelas de pago",
    "Soporte técnico especializado continuo"
  ];

  return (
    <section className="benefits-section">
      <div className="container">
        
        <div className="benefits-header">
          <h2>Beneficios Clave</h2>
          <p>Todo lo que necesitas para operar con tranquilidad.</p>
        </div>

        <div className="benefits-grid">
          {benefitsList.map((item, index) => (
            <div key={index} className="benefit-card">
              <div className="benefit-icon-wrapper">
                <span className="check-symbol">✓</span>
              </div>
              <span className="benefit-text">{item}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Benefits;