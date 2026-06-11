import "../styles/Contact.css";

function Contact({ language }) {
  const content = {
    es: {
      tag: "Conversemos",
      title: "Contacto",
      contacts: [
        {
          title: "Correo",
          value: "sotopauu@157gmail.com",
          action: "Enviar correo",
          link: "mailto:sotopauu@157gmail.com",
        },
        {
          title: "Teléfono",
          value: "+506 8508-9343",
          action: "Llamar",
          link: "tel:+5068508-9343",
        },
        {
          title: "GitHub",
          value: "github.com/08-pau",
          action: "Ver perfil",
          link: "https://github.com/08-pau",
        },
        {
          title: "LinkedIn",
          value: "linkedin.com/in/paula-alexia-soto-morales",
          action: "Conectar",
          link: "https://www.linkedin.com/in/paula-soto-morales-201122358",
        },
        
      ],
    },

    en: {
      tag: "Let's Talk",
      title: "Contact",
      contacts: [
        {
          title: "Email",
          value: "sotopauu@157gmail.com",
          action: "Send Email",
          link: "mailto:sotopauu@157gmail.com",
        },
        {
          title: "Phone",
          value: "+506 8508-9343",
          action: "Call",
          link: "tel:+5068508-9343",
        },
        {
          title: "GitHub",
          value: "github.com/08-pau",
          action: "View Profile",
          link: "https://github.com/08-pau",
        },
        {
          title: "LinkedIn",
          value: "linkedin.com/in/paula-alexia-soto-morales",
          action: "Connect",
          link: "https://www.linkedin.com/in/paula-soto-morales-201122358",
        },
     
      ],
    },
  };

  const text = content[language];

  return (
    <section id="contacto" className="contact">
      <div className="contact-header">
        <span className="contact-tag">{text.tag}</span>
        <h2>{text.title}</h2>
        <div className="contact-line"></div>
      </div>

      <div className="contact-container">
        {text.contacts.map((item, index) => (
          <div className="contact-card" key={index}>
            <span className="contact-number">0{index + 1}</span>

            <h3>{item.title}</h3>

            <p>{item.value}</p>

            <a
              href={item.link}
              target={item.link.startsWith("http") ? "_blank" : undefined}
              rel={item.link.startsWith("http") ? "noreferrer" : undefined}
            >
              {item.action} →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Contact;