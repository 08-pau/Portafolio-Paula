import "../styles/Hero.css";
import heroImage from "../assets/hero.png";
import cvFile from "../assets/CV-Paula Alexia Soto Morales.pdf";

function Hero({ language }) {

  const content = {
    es: {
      greeting: "Hola, soy",
      role: "Ingeniera en Sistemas de Información",

      description:
        "Desarrolladora Full Stack con experiencia en software, inteligencia artificial, bases de datos, Flutter, React y soluciones empresariales en la nube.",

      button: " Descargar CV"
    },

    en: {
      greeting: "Hello, I'm",
      role: "Information Systems Engineer",

      description:
        "Full Stack Developer with experience in software development, artificial intelligence, databases, Flutter, React and cloud solutions.",

      button: " Download Resume"
    }
  };

  const text = content[language];

  return (
    <section id="inicio" className="hero">

      <div className="hero-bubble bubble-1"></div>
      <div className="hero-bubble bubble-2"></div>
      <div className="hero-bubble bubble-3"></div>
      <div className="hero-bubble bubble-4"></div>
      <div className="hero-bubble bubble-5"></div>
      <div className="hero-bubble bubble-6"></div>
      <div className="hero-bubble bubble-7"></div>
      <div className="hero-bubble bubble-8"></div>
      <div className="hero-bubble bubble-9"></div>
      <div className="hero-bubble bubble-10"></div>
      <div className="hero-bubble bubble-12"></div>
      <div className="hero-bubble bubble-13"></div>

      <div className="hero-bg-circle"></div>

      <div className="hero-content">

        <p className="hero-small">
          {text.greeting}
        </p>

        <h1>Paula</h1>

        <h2>
          {text.role}
        </h2>

        <p className="hero-description">
          {text.description}
        </p>

        <a
          href={cvFile}
          download="CV-Paula Alexia Soto Morales.pdf"
          className="hero-btn"
        >
          {text.button}
        </a>

      </div>

      <div className="hero-image-container">
        <div className="hero-ring"></div>

        <div className="hero-glass">
          <img src={heroImage} alt="Paula" />
        </div>
      </div>

    </section>
  );
}

export default Hero;