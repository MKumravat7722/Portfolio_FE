import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <ThemeProvider>
      <div
        className="App position-relative"
        style={{
          minHeight: "100vh",
          backgroundColor: "var(--bg-body)",
          color: "var(--text-primary)",
        }}
      >
        <Navbar />
        <main>
          <Home />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Services />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;