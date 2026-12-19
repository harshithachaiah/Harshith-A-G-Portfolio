import Navbar from "./components/Navbar";
import ScrollUI from "./components/ScrollUI";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Quality from "./sections/Quality";
import Journey from "./sections/Journey";
import Beyond from "./sections/Beyond";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import useTheme from "./hooks/useTheme";
import "./styles/global.css";
import "./styles/layout.css";
import "./styles/sections.css";

export default function App() {
  const [theme, toggleTheme] = useTheme();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollUI />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main" className="page">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Quality />
        <Journey />
        <Beyond />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
