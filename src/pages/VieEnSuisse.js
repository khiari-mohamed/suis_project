import React, { useState, useEffect } from 'react';
import { FiMapPin, FiArrowRight, FiHome, FiBriefcase, FiDollarSign, FiTruck, FiHeart, FiShield, FiMail, FiBookOpen } from 'react-icons/fi';

const VieEnSuisse = () => {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const guides = [
    {
      id: 1,
      icon: <FiHeart style={{ fontSize: '2.5rem', color: '#e53935' }} />,
      title: 'Pourquoi choisir la Suisse : Qualité de vie et Opportunités',
      description: 'Explorez les multiples facettes qui font de la Suisse une destination privilégiée pour vivre et travailler, de sa stabilité économique à ses paysages époustouflants.',
      image: 'suise/280be2ae76b09d93fee1ec9b3212d4f6.jpg'
    },
    {
      id: 2,
      icon: <FiBriefcase style={{ fontSize: '2.5rem', color: '#e53935' }} />,
      title: 'Maîtriser l\'art du CV Suisse : Conseils et Modèles',
      description: 'Un guide complet pour rédiger un CV percutant et adapté aux attentes spécifiques des recruteurs en Suisse, augmentant ainsi vos chances de succès.',
      image: 'suise/280be2ae76b09d93fee1ec9b3212d4f6.jpg'
    },
    {
      id: 3,
      icon: <FiHome style={{ fontSize: '2.5rem', color: '#e53935' }} />,
      title: 'Le Marché du Logement en Suisse : Guide Complet pour Locataires',
      description: 'Naviguez avec succès dans le marché locatif suisse. De la recherche de l\'appartement idéal à la signature du bail, découvrez nos conseils pratiques.',
      image: 'suise/280be2ae76b09d93fee1ec9b3212d4f6.jpg'
    },
    {
      id: 4,
      icon: <FiTruck style={{ fontSize: '2.5rem', color: '#e53935' }} />,
      title: 'Transports en Suisse : Efficacité et Options Multiples',
      description: 'Découvrez l\'exceptionnel réseau de transports publics suisse (trains, bus, trams) et les alternatives pour une mobilité facilitée à travers le pays.',
      image: 'suise/280be2ae76b09d93fee1ec9b3212d4f6.jpg'
    },
    {
      id: 5,
      icon: <FiDollarSign style={{ fontSize: '2.5rem', color: '#e53935' }} />,
      title: 'Comprendre le Coût de la Vie en Suisse : Budget et Astuces',
      description: 'Une analyse détaillée des différents postes de dépenses en Suisse (logement, assurances, alimentation, loisirs) pour vous aider à planifier votre budget.',
      image: 'suise/280be2ae76b09d93fee1ec9b3212d4f6.jpg'
    },
    {
      id: 6,
      icon: <FiShield style={{ fontSize: '2.5rem', color: '#e53935' }} />,
      title: 'Système de Santé Suisse : LAMal, Franchises et Soins de Qualité',
      description: 'Un guide détaillé sur le fonctionnement de l\'assurance maladie obligatoire (LAMal) en Suisse, le choix de la franchise, la quote-part et l\'accès à un système de soins parmi les meilleurs au monde.',
      image: 'suise/280be2ae76b09d93fee1ec9b3212d4f6.jpg'
    }
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa', paddingTop: '0' }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #e53935 0%, #8e24aa 100%)',
        padding: windowWidth <= 768 ? '40px 20px' : '50px 20px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-50%',
          left: '-20%',
          width: windowWidth <= 768 ? '300px' : '600px',
          height: windowWidth <= 768 ? '300px' : '600px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '50%'
        }} />
        
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '800px', margin: '0 auto', paddingTop: '80px' }}>
          <div style={{ marginBottom: '30px' }}>
            <FiMapPin style={{ 
              fontSize: windowWidth <= 768 ? '3rem' : '4rem', 
              color: '#fff', 
              marginBottom: '20px' 
            }} />
          </div>
          <h1 style={{
            fontSize: windowWidth <= 768 ? '2.5rem' : windowWidth <= 1024 ? '3rem' : '3.5rem',
            color: '#fff',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: '700',
            marginBottom: '20px',
            textShadow: '0 2px 10px rgba(0,0,0,0.3)'
          }}>
            Vivre en Suisse : Guide Pratique
          </h1>
          <p style={{
            fontSize: windowWidth <= 768 ? '1.1rem' : '1.3rem',
            color: 'rgba(255,255,255,0.9)',
            marginBottom: '40px',
            textShadow: '0 1px 3px rgba(0,0,0,0.3)',
            padding: windowWidth <= 768 ? '0 10px' : '0'
          }}>
            Conseils, astuces et informations essentielles pour faciliter votre installation et votre quotidien en Helvétie.
          </p>
        </div>
      </section>

      {/* Guides Section */}
      <section style={{ padding: '80px 20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Section Header */}
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{
              fontSize: windowWidth <= 768 ? '2rem' : '2.5rem',
              color: '#1a237e',
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: '700',
              marginBottom: '15px'
            }}>
              Thématiques Clés
            </h2>
            <div style={{
              width: '100px',
              height: '4px',
              background: 'linear-gradient(135deg, #e53935, #ef5350)',
              margin: '0 auto',
              borderRadius: '2px'
            }} />
          </div>

          {/* Guides Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: windowWidth <= 768 ? '1fr' : windowWidth <= 1024 ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
            gap: '40px',
            marginBottom: '80px'
          }}>
            {guides.map((guide) => (
              <article
                key={guide.id}
                style={{
                  background: '#fff',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  border: '2px solid transparent'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
                  e.currentTarget.style.borderColor = '#e53935';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                  e.currentTarget.style.borderColor = 'transparent';
                }}
              >
                {/* Image */}
                <div style={{
                  position: 'relative',
                  height: '200px',
                  overflow: 'hidden'
                }}>
                  <img
                    src={guide.image}
                    alt={`Illustration pour ${guide.title}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'scale(1)';
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '20px',
                    left: '20px',
                    background: 'rgba(255,255,255,0.9)',
                    padding: '10px',
                    borderRadius: '50%',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                  }}>
                    {guide.icon}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '30px' }}>
                  <h3 style={{
                    fontSize: '1.3rem',
                    fontWeight: '600',
                    color: '#1a237e',
                    marginBottom: '15px',
                    lineHeight: '1.4',
                    fontFamily: 'Montserrat, sans-serif'
                  }}>
                    {guide.title}
                  </h3>

                  <p style={{
                    color: '#666',
                    lineHeight: '1.6',
                    marginBottom: '25px',
                    fontSize: '0.95rem'
                  }}>
                    {guide.description}
                  </p>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#e53935',
                    fontWeight: '600',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.gap = '12px';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.gap = '8px';
                  }}>
                    Lire l'article complet
                    <FiArrowRight style={{ fontSize: '18px' }} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section style={{ 
        padding: '80px 20px', 
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e3f2fd 100%)' 
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{
            fontSize: windowWidth <= 768 ? '2rem' : '2.5rem',
            color: '#1a237e',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: '700',
            marginBottom: '20px'
          }}>
            Des Questions ?
          </h2>
          <p style={{
            fontSize: windowWidth <= 768 ? '1.1rem' : '1.2rem',
            color: '#666',
            marginBottom: '40px',
            lineHeight: '1.6'
          }}>
            Notre équipe est là pour vous accompagner. N'hésitez pas à nous contacter pour des conseils personnalisés sur votre projet d'expatriation ou de carrière en Suisse.
          </p>
          
          <div style={{
            display: 'flex',
            flexDirection: windowWidth <= 768 ? 'column' : 'row',
            gap: '20px',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <button style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: '18px 35px',
              background: 'linear-gradient(135deg, #e53935, #c62828)',
              color: '#fff',
              border: 'none',
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 25px rgba(229, 57, 53, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = '0 15px 35px rgba(229, 57, 53, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 8px 25px rgba(229, 57, 53, 0.3)';
            }}>
              <FiMail style={{ fontSize: '20px' }} />
              Contactez-nous
            </button>

            <button style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: '18px 35px',
              background: 'transparent',
              color: '#e53935',
              border: '2px solid #e53935',
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#e53935';
              e.target.style.color = '#fff';
              e.target.style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = '#e53935';
              e.target.style.transform = 'translateY(0)';
            }}>
              <FiBookOpen style={{ fontSize: '20px' }} />
              Voir nos actualités
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VieEnSuisse;