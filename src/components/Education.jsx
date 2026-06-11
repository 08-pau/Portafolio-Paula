import "../styles/Education.css";

function Education({ language }) {

  const content = {
    es: {
      tag: "Formación Académica",
      title: "Educación",

      university: "Universidad Nacional de Costa Rica",

      degree: "Ingeniería en Sistemas de Información",

      description:
        "Formación enfocada en desarrollo de software, bases de datos, análisis de sistemas, inteligencia artificial, computación en la nube y gestión de proyectos tecnológicos."
    },

    en: {
      tag: "Academic Background",
      title: "Education",

      university: "National University of Costa Rica",

      degree: "Information Systems Engineering",

      description:
        "Education focused on software development, databases, systems analysis, artificial intelligence, cloud computing and technology project management."
    }
  };

  const text = content[language];

  return (
    <section id="educacion" className="education">

      <div className="education-header">
        <span className="education-tag">
          {text.tag}
        </span>

        <h2>{text.title}</h2>

        <div className="education-line"></div>
      </div>

      <div className="education-timeline">

        <div className="timeline-item">

          <div className="timeline-dot"></div>

          <div className="education-card">

            <span className="education-year">
              2021 - 2025
            </span>

            <h3>
              {text.university}
            </h3>

            <h4>
              {text.degree}
            </h4>

            <p className="education-description">
              {text.description}
            </p>

            <div className="education-skills">
              <span>Java</span>
              <span>Python</span>
              <span>React</span>
              <span>SQL</span>
              <span>Cloud</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;