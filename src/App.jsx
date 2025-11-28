import React, { useState, useEffect } from 'react';
// import './App.css';
import Navbar from "./components/navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Products from "./components/product/Product";
import Services from "./components/service/Service";
import About from "./components/About/About";
import Contact from "./components/contact/ContactForm";
import Footer from "./components/footer/Footer";
import { useLocation } from "react-router-dom";

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');
const location = useLocation();

  const scrollToSection = (section) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const section = params.get("section");

    if (section) {
      setTimeout(() => {
        scrollToSection(section);
      }, 200); // petit délai pour laisser la page charger
    }
  }, [location]);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100" style={{
      scrollbarWidth: 'none',
      msOverflowStyle: 'none'
    }}>
      <style>{`
        body {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        body::-webkit-scrollbar {
          display: none;
        }
        .modal-scroll::-webkit-scrollbar {
          display: none;
        }
        .modal-scroll {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
      `}</style>
      <Navbar 
        activeSection={activeSection}
        scrollToSection={scrollToSection}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <Hero scrollToSection={scrollToSection} />
      <Services />
      <Products />
      <About />
      <Contact />
      <Footer scrollToSection={scrollToSection} />
    </div>
  );
}

export default App;
