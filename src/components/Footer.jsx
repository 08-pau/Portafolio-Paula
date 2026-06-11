import "../styles/Footer.css";

function Footer({ language }) {

  const content = {
    es: {
      rights: "© 2026 Paula. Todos los derechos reservados.",
      portfolio: "Portafolio web creado con React."
    },

    en: {
      rights: "© 2026 Paula. All rights reserved.",
      portfolio: "Portfolio website built with React."
    }
  };

  const text = content[language];

  return (
    <footer className="footer">
      <p>{text.rights}</p>
      <p>{text.portfolio}</p>
    </footer>
  );
}

export default Footer;