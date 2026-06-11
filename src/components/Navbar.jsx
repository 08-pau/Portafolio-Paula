import "../styles/Navbar.css";

function Navbar({ language, setLanguage }) {

  const content = {
    es: {
      portfolio: "Portafolio",
      home: "Inicio",
      about: "Perfil",
      education: "Educación",
      experience: "Experiencia",
      skills: "Habilidades",
      projects: "Proyectos",
      contact: "Contacto"
    },

    en: {
      portfolio: "Portfolio",
      home: "Home",
      about: "Profile",
      education: "Education",
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact"
    }
  };

  const text = content[language];

  return (
    <header className="navbar">

      <div className="navbar-logo">
        <span className="logo-icon">▲</span>
        <span>{text.portfolio}</span>
      </div>

      <nav className="navbar-links">
        <a href="#inicio">{text.home}</a>
        <a href="#sobre-mi">{text.about}</a>
        <a href="#habilidades">{text.skills}</a>
        <a href="#proyectos">{text.projects}</a>
        <a href="#educacion">{text.education}</a>
        <a href="#experiencia">{text.experience}</a>
        <a href="#contacto">{text.contact}</a>
      </nav>

      <div className="navbar-language">

        <button
          className={language === "es" ? "active" : ""}
          onClick={() => setLanguage("es")}
        >
          ES
        </button>

        <button
          className={language === "en" ? "active" : ""}
          onClick={() => setLanguage("en")}
        >
          EN
        </button>

      </div>

    </header>
  );
}

export default Navbar;