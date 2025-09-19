import React from 'react';
import { FiSearch, FiBriefcase, FiMapPin, FiTrendingUp, FiCheckCircle, FiUsers, FiHeart } from 'react-icons/fi';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <video autoPlay muted loop playsInline>
          <source src="/Conditions dUtilisation Swissjobs fr.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Votre Avenir Professionnel
              <span className="highlight"> Commence Ici</span>
            </h1>
            <p className="hero-subtitle">
              Découvrez des opportunités uniques et propulsez votre carrière avec Swiss Jobs, votre partenaire de confiance pour l'emploi en Suisse.
            </p>
          </div>

          <div className="hero-search">
            <div className="search-box">
              <div className="search-input-group">
                <FiSearch className="search-icon" />
                <input 
                  type="text" 
                  placeholder="Poste, mot-clé, entreprise..."
                  className="search-input"
                />
              </div>
              <div className="search-input-group">
                <FiMapPin className="search-icon" />
                <input 
                  type="text" 
                  placeholder="Ville, canton..."
                  className="search-input"
                />
              </div>
              <button className="btn btn-primary search-btn">
                <FiSearch />
                Rechercher
              </button>
            </div>
          </div>

          <div className="hero-actions">
            <button className="btn btn-primary btn-large">
              <FiBriefcase />
              Voir les Offres
            </button>
            <button className="btn btn-outline btn-large">
              <FiTrendingUp />
              Espace Société
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <div className="stat-icon">
                <FiCheckCircle />
              </div>
              <div className="stat-content">
                <div className="stat-number">1,200+</div>
                <div className="stat-label">Postes Pourvus</div>
              </div>
            </div>
            <div className="stat">
              <div className="stat-icon">
                <FiUsers />
              </div>
              <div className="stat-content">
                <div className="stat-number">300+</div>
                <div className="stat-label">Entreprises Partenaires</div>
              </div>
            </div>
            <div className="stat">
              <div className="stat-icon">
                <FiHeart />
              </div>
              <div className="stat-content">
                <div className="stat-number">98%</div>
                <div className="stat-label">Taux de Satisfaction Client</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;