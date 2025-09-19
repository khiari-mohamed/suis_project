import React from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiInstagram } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img src="logo.webp" alt="Swiss Jobs" style={{
                height: '50px',
                width: 'auto',
                objectFit: 'contain'
              }} />
            </div>
            <p className="footer-description">
              Swiss Jobs, votre partenaire de confiance pour le recrutement en Suisse. 
              Nous connectons les talents exceptionnels avec les entreprises innovantes.
            </p>
            <div className="social-links">
              <a href="https://www.linkedin.com/company/swissjobs-fr" className="social-link" target="_blank" rel="noopener noreferrer">
                <FiLinkedin />
              </a>
              <a href="https://www.instagram.com/swissjobs.fr/" className="social-link" target="_blank" rel="noopener noreferrer">
                <FiInstagram />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Swiss Jobs</h4>
            <ul className="footer-links">
              <li><a href="/a-propos">À Propos de Nous</a></li>
              <li><a href="/equipe">Notre Équipe</a></li>
              <li><a href="/carrieres">Carrières chez Swiss Jobs</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Candidats</h4>
            <ul className="footer-links">
              <li><a href="/offres">Toutes les Offres</a></li>
              <li><a href="/deposer-cv">Déposer un CV</a></li>
              <li><a href="/conseils">Conseils Carrière</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Entreprises</h4>
            <ul className="footer-links">
              <li><a href="/services">Nos Services</a></li>
              <li><a href="/contact">Contactez-nous</a></li>
              <li><a href="/testimonials">Témoignages Clients</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Contact</h4>
            <div className="contact-info">
              <div className="contact-item">
                <FiMail />
                <a href="mailto:contact@swissjobs.fr" style={{ color: 'inherit', textDecoration: 'none' }}>contact@swissjobs.fr</a>
              </div>
              <div className="contact-item">
                <FiPhone />
                <a href="https://wa.me/33960077219" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>09 60 07 72 19</a>
              </div>
              <div className="contact-item">
                <FiMapPin />
                <span>RUBILIS, RUE DE L'EUROPE, 74200 THONON LES BAINS, France</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 SwissJobs. Tous droits réservés.</p>
            <div className="footer-bottom-links">
              <Link to="/mentions-legales">Mentions légales</Link>
              <Link to="/politique-confidentialite">Politique de confidentialité</Link>
              <Link to="/conditions-utilisation">Conditions d'utilisation</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;