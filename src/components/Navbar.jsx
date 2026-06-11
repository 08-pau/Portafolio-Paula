import { useState } from "react";
import "../styles/Navbar.css";

function Navbar({ language, setLanguage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const content = {
    es: {
      portfolio: "Portafolio",
      home: "Inicio",
      about: "Perfil",
      education: "Educación",
      experience: "Experiencia",
      skills: "Habilidades",
      projects: "Proyectos",
      contact: "Contacto",
    },
    en: {
      portfolio: "Portfolio",
      home: "Home",
      about: "Profile",
      education: "Education",
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
    },
  };

  const text = content[language];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-logo">
        <span className="logo-icon">▲</span>
        <span>{text.portfolio}</span>
      </div>

      <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </button>

      <div className={`navbar-menu ${menuOpen ? "active" : ""}`}>
        <nav className="navbar-links">
          <a href="#inicio" onClick={closeMenu}>{text.home}</a>
          <a href="#sobre-mi" onClick={closeMenu}>{text.about}</a>
          <a href="#habilidades" onClick={closeMenu}>{text.skills}</a>
          <a href="#proyectos" onClick={closeMenu}>{text.projects}</a>
          <a href="#educacion" onClick={closeMenu}>{text.education}</a>
          <a href="#experiencia" onClick={closeMenu}>{text.experience}</a>
          <a href="#contacto" onClick={closeMenu}>{text.contact}</a>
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
      </div>
    </header>
  );
}

export default Navbar;