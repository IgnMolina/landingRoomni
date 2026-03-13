import React from 'react';
import './Problem.css';

const Problem: React.FC = () => {
  const problems = [
    {
      id: 1,
      icon: "🔒", // Puedes cambiar esto por un SVG o icono de librería
      title: "Atado al Escritorio",
      description: "La gestión tradicional te obliga a estar presente físicamente. Sin acceso remoto, pierdes el control cuando no estás en el hotel.",
      solution: "Gestión 100% en la Nube con AWS"
    },
    {
      id: 2,
      icon: "⚠️",
      title: "Errores Manuales",
      description: "El registro manual de consumos de frigobar, limpieza y reservas aumenta el riesgo de errores humanos y pérdidas de dinero.",
      solution: "Automatización de Procesos"
    },
    {
      id: 3,
      icon: "📉",
      title: "Sistemas Complejos",
      description: "Software antiguo y difícil de entender que requiere semanas de capacitación para tus empleados.",
      solution: "Interfaz Intuitiva y Moderna"
    }
  ];

  return (
    <section className="problem-section" id="problemas">
      <div className="container">
        <div className="section-header">
          <h2>¿La gestión de tu hotel te detiene?</h2>
          <p>
            Muchos hoteleros pierden tiempo valioso lidiando con ineficiencias. 
            Identificamos los desafíos críticos que frenan tu crecimiento.
          </p>
        </div>

        <div className="problems-grid">
          {problems.map((item) => (
            <div key={item.id} className="problem-card">
              <div className="icon-wrapper">{item.icon}</div>
              <h3>{item.title}</h3>
              <p className="problem-desc">{item.description}</p>
              <div className="solution-badge">
                <span>Solución Roomni: </span>
                <strong>{item.solution}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;