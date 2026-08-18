import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import AboutSplit from './components/AboutSplit';
import ServiceBento from './components/ServiceBento';
import GlobalNetwork from './components/GlobalNetwork';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Quote from './pages/Quote';
import ServiceDetail from './pages/ServiceDetail';
import About from './pages/About';
import Industries from './pages/Industries';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={
            <main>
              <Hero />
              <Stats />
              <AboutSplit />
              <ServiceBento />
              <GlobalNetwork />
              <CTA />
            </main>
          } />
          <Route path="/about" element={<About />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/quote" element={<Quote />} />
          <Route path="/services/:serviceId" element={<ServiceDetail />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
