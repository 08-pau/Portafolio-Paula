import "../styles/Projects.css";

function Projects({ language }) {

  const content = {
    es: {
      tag: "Trabajo realizado",
      title: "Proyectos Destacados",

      projects: [
        {
          label: "IA",
          title: "Consultor Virtual",
          description:
            "Sistema empresarial basado en inteligencia artificial generativa para apoyar el análisis de información y la toma de decisiones.",
          technologies: "LangChain • Azure • PostgreSQL • APIs REST",
        },

        {
          label: "Web",
          title: "Portafolio Web",
          description:
            "Página web personal desarrollada con React para presentar perfil profesional, experiencia, habilidades y proyectos.",
          technologies: "React • HTML • CSS • JavaScript",
        },

        {
          label: "Cloud",
          title: "Infraestructura Azure",
          description:
            "Configuración y despliegue de soluciones empresariales en máquinas virtuales dentro de la nube.",
          technologies: "Azure • Cloud Computing • VM",
        }
      ]
    },

    en: {
      tag: "Featured Work",
      title: "Featured Projects",

      projects: [
        {
          label: "AI",
          title: "Virtual Consultant",
          description:
            "Enterprise system powered by generative artificial intelligence to support information analysis and decision-making.",
          technologies: "LangChain • Azure • PostgreSQL • REST APIs",
        },

        {
          label: "Web",
          title: "Portfolio Website",
          description:
            "Personal website built with React to showcase professional profile, experience, skills and projects.",
          technologies: "React • HTML • CSS • JavaScript",
        },

        {
          label: "Cloud",
          title: "Azure Infrastructure",
          description:
            "Configuration and deployment of enterprise solutions on cloud-based virtual machines.",
          technologies: "Azure • Cloud Computing • VM",
        }
      ]
    }
  };

  const text = content[language];

  return (
    <section id="proyectos" className="projects">

      <div className="projects-header">
        <span className="projects-tag">
          {text.tag}
        </span>

        <h2>{text.title}</h2>

        <div className="projects-line"></div>
      </div>

      <div className="projects-container">

        {text.projects.map((project, index) => (
          <div className="project-card" key={index}>

            <span className="project-label">
              {project.label}
            </span>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tech">
              {project.technologies}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;