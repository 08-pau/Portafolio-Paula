import "../styles/Experience.css";

function Experience({ language }) {

  const content = {
    es: {
      tag: "Trayectoria profesional",
      title: "Experiencia",

      company: "Alegre y Bravo Consultores",

      position: "Full Stack Developer",

      description:
        "Desarrollo de un consultor virtual empresarial basado en inteligencia artificial generativa para apoyar el análisis de información y la toma de decisiones.",

      stat1: "Integración de agentes inteligentes",

      stat2: "Comunicación con servicios REST",

      stat3: "Gestión de bases de datos relacionales",

      stat4: "Despliegue en máquinas virtuales Azure",

      ai: "IA"
    },

    en: {
      tag: "Professional Journey",
      title: "Experience",

      company: "Alegre y Bravo Consultants",

      position: "Full Stack Developer",

      description:
        "Development of an enterprise virtual consultant powered by generative artificial intelligence to support information analysis and decision-making.",

      stat1: "Integration of intelligent agents",

      stat2: "Communication with REST services",

      stat3: "Management of relational databases",

      stat4: "Deployment on Azure virtual machines",

      ai: "AI"
    }
  };

  const text = content[language];

  return (
    <section id="experiencia" className="experience">

      <div className="experience-header">
        <span className="experience-tag">
          {text.tag}
        </span>

        <h2>{text.title}</h2>

        <div className="experience-line"></div>
      </div>

      <div className="experience-card">

        <div className="experience-left">

          <span className="experience-date">
            2025 - 2026
          </span>

          <h3>{text.company}</h3>

          <h4>{text.position}</h4>

          <p>
            {text.description}
          </p>

          <div className="experience-buttons">
            <span>Flutter</span>
            <span>LangChain</span>
            <span>Azure</span>
            <span>PostgreSQL</span>
          </div>

        </div>

        <div className="experience-right">

          <div className="experience-stat">
            <strong>{text.ai}</strong>
            <p>{text.stat1}</p>
          </div>

          <div className="experience-stat">
            <strong>API</strong>
            <p>{text.stat2}</p>
          </div>

          <div className="experience-stat">
            <strong>DB</strong>
            <p>{text.stat3}</p>
          </div>

          <div className="experience-stat">
            <strong>Cloud</strong>
            <p>{text.stat4}</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Experience;