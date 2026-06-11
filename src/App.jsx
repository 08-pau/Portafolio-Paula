import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Education from "./components/Education";
import Experience from "./components/Experience";

import "./App.css";

function App() {

  const [language, setLanguage] = useState("es");

  return (
    <div className="app">

      <Navbar
        language={language}
        setLanguage={setLanguage}
      />

      <Hero language={language} />
      <About language={language} />
      <Skills language={language} />
      <Projects language={language} />
      <Education language={language} />
      <Experience language={language} />
     <Contact language={language} />
      <Footer language={language} />

    </div>
  );
}

export default App;