import "../styles/About.css";

function About({ language }) {

  const content = {
    es: {
      tag: "Sobre mí",
      title: "Perfil Profesional",
      badge: "Full Stack Developer",
      heading: "Creando soluciones tecnológicas con impacto real",

      p1: "Ingeniera en Sistemas de Información con experiencia en el desarrollo de software, desde la concepción hasta el despliegue de soluciones tecnológicas.",

      p2: "He participado en el diseño e implementación de un consultor virtual empresarial basado en inteligencia artificial generativa, integrando frontend, backend, bases de datos relacionales e infraestructura en Azure.",

      p3: "Me caracterizo por mi capacidad para trabajar en equipo, comunicar ideas técnicas con claridad y adaptarme rápidamente a nuevos desafíos tecnológicos.",

      profile: "Perfil",
      technical: "Técnico",

      ai: "IA"
    },

    en: {
      tag: "About Me",
      title: "Professional Profile",
      badge: "Full Stack Developer",
      heading: "Building technology solutions with real impact",

      p1: "Information Systems Engineer with experience in software development, from concept and design to deployment of technological solutions.",

      p2: "I have participated in the design and implementation of an enterprise virtual consultant powered by generative artificial intelligence, integrating frontend, backend, relational databases and Azure infrastructure.",

      p3: "I am characterized by my ability to work in teams, communicate technical ideas clearly, and quickly adapt to new technological challenges.",

      profile: "Profile",
      technical: "Technical",

      ai: "AI"
    }
  };

  const text = content[language];

  return (
    <section id="sobre-mi" className="about">
      <div className="about-header">
        <span className="about-tag">{text.tag}</span>

        <h2>{text.title}</h2>

        <div className="about-line"></div>
      </div>

      <div className="about-container">
        <div className="about-text">

          <span className="about-badge">
            {text.badge}
          </span>

          <h3>{text.heading}</h3>

          <p>{text.p1}</p>

          <p>{text.p2}</p>

          <p>{text.p3}</p>

        </div>

        <div className="about-orbit">
          <div className="orbit-center">
            <h4>{text.profile}</h4>
            <span>{text.technical}</span>
          </div>

          <span className="orbit-item item-1">React</span>
          <span className="orbit-item item-2">Flutter</span>
          <span className="orbit-item item-3">Python</span>
          <span className="orbit-item item-4">Azure</span>
          <span className="orbit-item item-5">SQL</span>
          <span className="orbit-item item-6">{text.ai}</span>
        </div>
      </div>
    </section>
  );
}

export default About;