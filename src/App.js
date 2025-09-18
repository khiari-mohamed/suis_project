import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Cantons from './components/Cantons';
import CantonSection from './components/CantonSection';
import Partners from './components/Partners';
import Testimonials from './components/Testimonials';
import MediaMentions from './components/MediaMentions';
import CallToAction from './components/CallToAction';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';
import EspaceCandidat from './pages/EspaceCandidat';
import EspaceSociete from './pages/EspaceSociete';
import Actualites from './pages/Actualites';
import VieEnSuisse from './pages/VieEnSuisse';
import APropos from './pages/APropos';
import PolitiqueConfidentialite from './pages/PolitiqueConfidentialite';
import MentionsLegales from './pages/MentionsLegales';
import ConditionsUtilisation from './pages/ConditionsUtilisation';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import FloatingContact from './components/FloatingContact';
import './styles/globals.css';

const HomePage = () => (
  <>
    <Hero />
    <Cantons />
    <CantonSection />
    <Testimonials />
    <BlogSection />
    <Partners />
    <MediaMentions />
    <CallToAction />
  </>
);

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/candidat" element={<EspaceCandidat />} />
          <Route path="/societe" element={<EspaceSociete />} />
          <Route path="/actualites" element={<Actualites />} />
          <Route path="/vie-suisse" element={<VieEnSuisse />} />
          <Route path="/apropos" element={<APropos />} />
          <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/conditions-utilisation" element={<ConditionsUtilisation />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
        <Footer />
        <FloatingContact />
      </div>
    </Router>
  );
}

export default App;