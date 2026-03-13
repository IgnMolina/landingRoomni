import React from 'react';
import './Solution.css';

const Solution: React.FC = () => {
  return (
    <section className="solution-section" id="soluciones">
      <div className="container">
        <div className="section-header">
          <h2>Una Plataforma, Todo tu Hotel</h2>
          <p>
            Roomni centraliza cada aspecto de tu negocio en una interfaz moderna, rápida y fácil de usar.
          </p>
        </div>

        {/* --- 1. LOS 3 PILARES --- */}
        <div className="features-grid">
          {/* Pilar 1: Operaciones */}
          <div className="feature-card">
            <div className="card-icon">🛏️</div>
            <h3>Gestión Operativa</h3>
            <ul>
              <li><strong>Estado en Tiempo Real:</strong> Monitorea ocupación y limpieza al instante.</li>
              <li><strong>Late Check-Out:</strong> Cobra salidas tardías automáticamente.</li>
              <li><strong>Frigobar:</strong> Carga consumos directo a la cuenta desde el celular.</li>
            </ul>
          </div>

          {/* Pilar 2: Huéspedes (CRM) */}
          <div className="feature-card">
            <div className="card-icon">👥</div>
            <h3>Experiencia del Huésped</h3>
            <ul>
              <li><strong>Historial Completo:</strong> Conoce las preferencias de tus clientes.</li>
              <li><strong>Alertas VIP:</strong> Avisos de cumpleaños para dar un trato especial.</li>
              <li><strong>Previsión:</strong> Anticípate a la ocupación de la próxima semana.</li>
            </ul>
          </div>

          {/* Pilar 3: Administración */}
          <div className="feature-card">
            <div className="card-icon">📊</div>
            <h3>Control Total</h3>
            <ul>
              <li><strong>Caja y Facturación:</strong> Cierre de caja diario y facturación simple.</li>
              <li><strong>Inventario:</strong> Alertas cuando se acaba el café o los amenities.</li>
              <li><strong>Cafetería:</strong> Gestiona las comandas del desayuno.</li>
            </ul>
          </div>
        </div>

        {/* --- 2. BLOQUE DE MOVILIDAD (APP) --- */}
        <div className="mobile-feature-block">
            <div className="mobile-text">
                <h3>🏨 Tu Recepción en el Bolsillo</h3>
                <p>
                    <strong>Roomni es Mobile First.</strong> Gracias a nuestra tecnología PWA, instalas la App en tu celular en segundos sin ocupar espacio.
                    Gestiona reservas, revisa la limpieza y controla la caja desde cualquier lugar.
                </p>
            </div>
            <div className="mobile-visual">
                {/* Simulamos un celular con CSS puro o imagen */}
                <span style={{fontSize: '4rem'}}>📱</span>
            </div>
        </div>

        {/* --- 3. EL BONUS PACK (Oferta Irresistible) --- */}
        <div className="bonus-container">
            <div className="bonus-badge">🎁 INCLUIDO GRATIS</div>
            <div className="bonus-header">
                <h3>Pack de Digitalización Total</h3>
                <p>Modernizamos la experiencia de tu huésped sin costo extra.</p>
            </div>
            
            <div className="bonus-content-wrapper">
                {/* Bonus 1: Web */}
                <div className="bonus-item">
                    <div className="bonus-icon">🌐</div>
                    <div className="bonus-text">
                        <h4>Página Web Oficial</h4>
                        <p>Diseñamos tu sitio web para atraer reservas directas sin comisiones.</p>
                    </div>
                </div>

                {/* Bonus 2: QR */}
                <div className="bonus-item">
                    <div className="bonus-icon">🤳</div>
                    <div className="bonus-text">
                        <h4>Concierge Digital QR</h4>
                        <p>Un código QR en cada habitación: Clave Wi-Fi, Menú de Cafetería y Guía del Hotel.</p>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Solution;