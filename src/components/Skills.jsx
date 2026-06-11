import "../styles/Skills.css";

function Skills({ language }) {

  const content = {
    es: {
      tag: "Mis capacidades",
      title: "Habilidades Técnicas",

      skills: [
        {
          title: "Lenguajes",
          description:
            "Dart, JavaScript, TypeScript, Python, Java, C++, SQL, NoSQL, C#, .NET",
        },

        {
          title: "Frontend",
          description: "Flutter, React, HTML, CSS, Astro",
        },

        {
          title: "Backend",
          description: "Node.js, Express, APIs REST",
        },

        {
          title: "Bases de Datos",
          description:
            "PostgreSQL, MySQL, Oracle, MariaDB, MongoDB, Firebase",
        },

        {
          title: "Inteligencia Artificial",
          description:
            "LangChain, IA Generativa, Agentes Inteligentes",
        },

        {
          title: "Cloud & DevOps",
          description:
            "Azure, Cloud Computing, Máquinas Virtuales",
        },

        {
          title: "Herramientas",
          description:
            "Git, Jira, PostgreSQL, cPanel, Elementor",
        },

        {
          title: "Metodologías",
          description:
            "CPMAI y Gestión Ágil de Proyectos",
        },
      ]
    },

    en: {
      tag: "My Capabilities",
      title: "Technical Skills",

      skills: [
        {
          title: "Languages",
          description:
            "Dart, JavaScript, TypeScript, Python, Java, C++, SQL, NoSQL, C#, .NET",
        },

        {
          title: "Frontend",
          description: "Flutter, React, HTML, CSS, Astro",
        },

        {
          title: "Backend",
          description: "Node.js, Express, REST APIs",
        },

        {
          title: "Databases",
          description:
            "PostgreSQL, MySQL, Oracle, MariaDB, MongoDB, Firebase",
        },

        {
          title: "Artificial Intelligence",
          description:
            "LangChain, Generative AI, Intelligent Agents",
        },

        {
          title: "Cloud & DevOps",
          description:
            "Azure, Cloud Computing, Virtual Machines",
        },

        {
          title: "Tools",
          description:
            "Git, Jira, PostgreSQL, cPanel, Elementor",
        },

        {
          title: "Methodologies",
          description:
            "CPMAI and Agile Project Management",
        },
      ]
    }
  };

  const text = content[language];

  return (
    <section id="habilidades" className="skills">

      <div className="skills-header">
        <span className="skills-tag">
          {text.tag}
        </span>

        <h2>{text.title}</h2>

        <div className="skills-line"></div>
      </div>

      <div className="skills-container">

        {text.skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <h3>{skill.title}</h3>
            <p>{skill.description}</p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;