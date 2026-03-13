import React from 'react';
import './Contact.css';

const Contact: React.FC = () => {
  return (
    <footer className="contact-section" id="contacto">
      <div className="container">
        <div className="contact-grid">
          
          {/* Columna Izquierda: Texto */}
          <div className="contact-info">
            <h2>Empieza a transformar tu hotel hoy</h2>
            <p>
              Deja de luchar con hojas de cálculo y sistemas antiguos. 
              Prueba Roomni y descubre el poder de la gestión integral en la nube.
            </p>
            
            <div className="contact-points">
              <div className="point">
                <span className="icon">🚀</span>
                <span>Implementación rápida</span>
              </div>
              <div className="point">
                <span className="icon">🛡️</span>
                <span>Soporte técnico incluido</span>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Formulario */}
          <div className="contact-form-wrapper">
            <form className="contact-form">
              <h3>Solicitar Demo</h3>
              
              <div className="form-group">
                <label htmlFor="name">Nombre Completo</label>
                <input type="text" id="name" placeholder="Ej. Carlos Rodriguez" />
              </div>

              <div className="form-group">
                <label htmlFor="hotel">Nombre del Hotel</label>
                <input type="text" id="hotel" placeholder="Ej. Hotel Miramar" />
              </div>

              <div className="form-group">
                <label htmlFor="email">Correo Electrónico</label>
                <input type="email" id="email" placeholder="hola@tu-hotel.com" />
              </div>

              <div className="form-group">
                <label htmlFor="message">Mensaje (Opcional)</label>
                <textarea id="message" rows={3} placeholder="¿Cuántas habitaciones tienes?"></textarea>
              </div>

              <button type="submit" className="btn-submit">
                Enviar Solicitud
              </button>
            </form>
          </div>
        
        </div>
        
        <div className="footer-bottom">
          <p>© 2026 Roomni - Gestión Hotelera Inteligente.</p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;