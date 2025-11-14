import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Accueil from './routes/Accueil';
import Services from './routes/Services';
import Portfolio from './routes/Portfolio';
import Contact from './routes/Contact';
import MentionsLegales from './routes/MentionsLegales';

function App(){
  return (
    <>
      <Header />
      <main style={{marginTop: '80px'}}>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
