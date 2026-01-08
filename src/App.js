import React from "react";
import "./App.css";
import { Toaster } from 'sonner';
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import TechStack from "./components/TechStack";
import Process from "./components/Process";
import Portfolio from "./components/Portfolio";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Toaster position="top-right" richColors />
      <Header />
      <main className="main-content">
        <Hero />
        <Services />
        <WhyUs />
        <div id="tech-stack">
          <TechStack />
        </div>
        <div id="process">
          <Process />
        </div>
        <Portfolio />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;