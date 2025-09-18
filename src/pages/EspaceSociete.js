import React, { useState, useEffect } from 'react';
import { FiBriefcase, FiUsers, FiGlobe, FiTrendingUp, FiTarget, FiAward, FiUser, FiMail, FiPhone } from 'react-icons/fi';

const EspaceSociete = () => {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const services = [
    {
      id: 1,
      icon: <FiTarget style={{ fontSize: '3rem', color: '#e53935' }} />,
      title: 'Recrutement de Valeurs',
      description: 'Nous identifions des talents qui partagent vos valeurs fondamentales, assurant une intégration harmonieuse et un engagement à long terme.',
      features: [
        'Analyse approfondie de votre culture d\'entreprise',
        'Sourcing ciblé de candidats alignés avec vos valeurs',
        'Entretiens axés sur les compétences comportementales et l\'adéquation culturelle'
      ]
    },
    {
      id: 2,
      icon: <FiUsers style={{ fontSize: '3rem', color: '#e53935' }} />,
      title: 'Recrutement Cadres',
      description: 'Notre expertise nous permet de trouver les leaders et managers qui piloteront votre croissance et inspireront vos équipes.',
      features: [
        'Approche directe et confidentielle',
        'Évaluation rigoureuse des compétences managériales et stratégiques',
        'Accès à un réseau étendu de cadres expérimentés'
      ]
    },
    {
      id: 3,
      icon: <FiGlobe style={{ fontSize: '3rem', color: '#e53935' }} />,
      title: 'Recrutement International',
      description: 'Nous accompagnons les entreprises suisses dans la recherche de talents en France et à l\'international, en assurant une sélection rigoureuse et un accompagnement sur mesure.',
      features: [
        'Accès à un vivier de talents qualifiés au-delà des frontières',
        'Maîtrise des enjeux réglementaires transfrontaliers',
        'Intégration facilitée grâce à notre connaissance des marchés suisse et français'
      ]
    },
    {
      id: 4,
      icon: <FiTrendingUp style={{ fontSize: '3rem', color: '#e53935' }} />,
      title: 'Recrutement Dirigeants (Executive Search)',
      description: 'Une approche sur-mesure et discrète pour identifier et attirer les talents de haut niveau qui façonneront l\'avenir de votre organisation.',
      features: [
        'Mandats exclusifs et confidentiels',
        'Cartographie approfondie du marché',
        'Accompagnement dans la négociation et l\'intégration'
      ]
    },
    {
      id: 5,
      icon: <FiBriefcase style={{ fontSize: '3rem', color: '#e53935' }} />,
      title: 'Conseil RH Stratégique',
      description: 'Au-delà du recrutement, nous vous accompagnons dans l\'optimisation de vos processus RH et le développement de vos talents.',
      features: [
        'Audit de vos pratiques de recrutement',
        'Développement de stratégies d\'attraction et de rétention des talents',
        'Accompagnement au changement et développement organisationnel'
      ]
    },
    {
      id: 6,
      icon: <FiAward style={{ fontSize: '3rem', color: '#e53935' }} />,
      title: 'Évaluation de Potentiel',
      description: 'Identifiez les compétences clés et le potentiel de développement de vos collaborateurs ou candidats grâce à des outils d\'évaluation fiables.',
      features: [
        'Tests psychométriques et mises en situation',
        'Assessment centers personnalisés',
        'Rapports détaillés et plans de développement individuels'
      ]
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
            <FiBriefcase style={{ 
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
            Espace Société
          </h1>
          <p style={{
            fontSize: windowWidth <= 768 ? '1.1rem' : '1.3rem',
            color: 'rgba(255,255,255,0.9)',
            marginBottom: '40px',
            textShadow: '0 1px 3px rgba(0,0,0,0.3)',
            padding: windowWidth <= 768 ? '0 10px' : '0'
          }}>
            Des solutions de recrutement sur mesure pour attirer, développer et retenir les meilleurs talents en Suisse.
          </p>
          <button style={{
            background: 'rgba(255,255,255,0.2)',
            border: '2px solid rgba(255,255,255,0.8)',
            color: '#fff',
            padding: windowWidth <= 768 ? '12px 25px' : '15px 30px',
            borderRadius: '50px',
            fontSize: windowWidth <= 768 ? '1rem' : '1.1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.3)';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.2)';
            e.target.style.transform = 'translateY(0)';
          }}>
            Découvrir nos solutions
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section style={{ padding: '80px 20px', background: '#fff' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: windowWidth <= 768 ? '1fr' : windowWidth <= 1024 ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
            gap: '40px'
          }}>
            {services.map((service) => (
              <div
                key={service.id}
                style={{
                  background: '#fff',
                  borderRadius: '20px',
                  padding: '40px 30px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  border: '2px solid transparent'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
                  e.currentTarget.style.borderColor = '#e53935';
                  const icon = e.currentTarget.querySelector('.service-icon');
                  if (icon) icon.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                  e.currentTarget.style.borderColor = 'transparent';
                  const icon = e.currentTarget.querySelector('.service-icon');
                  if (icon) icon.style.transform = 'scale(1)';
                }}
              >
                <div className="service-icon" style={{ 
                  marginBottom: '25px',
                  transition: 'transform 0.3s ease'
                }}>
                  {service.icon}
                </div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#1a237e',
                  marginBottom: '15px',
                  fontFamily: 'Montserrat, sans-serif'
                }}>
                  {service.title}
                </h3>
                <p style={{
                  color: '#666',
                  lineHeight: '1.6',
                  marginBottom: '20px',
                  fontSize: '1rem'
                }}>
                  {service.description}
                </p>
                <ul style={{
                  textAlign: 'left',
                  listStyle: 'none',
                  padding: '0',
                  margin: '0'
                }}>
                  {service.features.map((feature, index) => (
                    <li key={index} style={{
                      color: '#555',
                      marginBottom: '8px',
                      fontSize: '0.9rem',
                      position: 'relative',
                      paddingLeft: '20px'
                    }}>
                      <span style={{
                        position: 'absolute',
                        left: '0',
                        color: '#e53935',
                        fontWeight: 'bold'
                      }}>•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section style={{ 
        padding: '80px 20px', 
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e3f2fd 100%)' 
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '15px',
              marginBottom: '20px'
            }}>
              <FiUsers style={{
                fontSize: '3rem',
                color: '#e53935'
              }} />
              <h2 style={{
                fontSize: windowWidth <= 768 ? '2rem' : '2.5rem',
                color: '#1a237e',
                margin: '0',
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: '700'
              }}>
                Prêt à trouver vos futurs talents ?
              </h2>
            </div>
            <p style={{
              fontSize: windowWidth <= 768 ? '1.1rem' : '1.2rem',
              color: '#666',
              margin: '0'
            }}>
              Contactez nos experts pour discuter de vos besoins spécifiques et découvrir comment nous pouvons vous aider à atteindre vos objectifs de recrutement.
            </p>
          </div>

          {/* Contact Form */}
          <div style={{
            background: '#fff',
            borderRadius: '20px',
            padding: windowWidth <= 768 ? '30px 25px' : '40px',
            boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
            border: '2px solid #e0e0e0'
          }}>
            <form style={{ textAlign: 'left' }}>
              {/* Company and Contact Person */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: windowWidth <= 768 ? '1fr' : '1fr 1fr', 
                gap: '25px', 
                marginBottom: '25px' 
              }}>
                <div>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '10px', 
                    fontWeight: '600', 
                    color: '#1a237e',
                    fontSize: '1rem'
                  }}>
                    Nom de l'entreprise*
                  </label>
                  <div style={{ position: 'relative' }}>
                    <FiBriefcase style={{
                      position: 'absolute',
                      left: '15px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: '#e53935',
                      fontSize: '18px'
                    }} />
                    <input
                      type="text"
                      placeholder="Votre entreprise"
                      style={{
                        width: '100%',
                        padding: '15px 15px 15px 50px',
                        border: '2px solid #e0e0e0',
                        borderRadius: '12px',
                        fontSize: '1rem',
                        transition: 'border-color 0.3s ease'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#e53935'}
                      onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                    />
                  </div>
                </div>
                <div>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '10px', 
                    fontWeight: '600', 
                    color: '#1a237e',
                    fontSize: '1rem'
                  }}>
                    Personne de contact*
                  </label>
                  <div style={{ position: 'relative' }}>
                    <FiUser style={{
                      position: 'absolute',
                      left: '15px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: '#e53935',
                      fontSize: '18px'
                    }} />
                    <input
                      type="text"
                      placeholder="Votre nom"
                      style={{
                        width: '100%',
                        padding: '15px 15px 15px 50px',
                        border: '2px solid #e0e0e0',
                        borderRadius: '12px',
                        fontSize: '1rem',
                        transition: 'border-color 0.3s ease'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#e53935'}
                      onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                    />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div style={{ marginBottom: '25px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '10px', 
                  fontWeight: '600', 
                  color: '#1a237e',
                  fontSize: '1rem'
                }}>
                  E-mail*
                </label>
                <div style={{ position: 'relative' }}>
                  <FiMail style={{
                    position: 'absolute',
                    left: '15px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#e53935',
                    fontSize: '18px'
                  }} />
                  <input
                    type="email"
                    placeholder="votre.email@entreprise.com"
                    style={{
                      width: '100%',
                      padding: '15px 15px 15px 50px',
                      border: '2px solid #e0e0e0',
                      borderRadius: '12px',
                      fontSize: '1rem',
                      transition: 'border-color 0.3s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#e53935'}
                    onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                  />
                </div>
              </div>

              {/* Phone */}
              <div style={{ marginBottom: '30px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '10px', 
                  fontWeight: '600', 
                  color: '#1a237e',
                  fontSize: '1rem'
                }}>
                  Numéro de téléphone*
                </label>
                <div style={{ position: 'relative' }}>
                  <FiPhone style={{
                    position: 'absolute',
                    left: '15px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#e53935',
                    fontSize: '18px'
                  }} />
                  <input
                    type="tel"
                    placeholder="+41 00 000 00 00"
                    style={{
                      width: '100%',
                      padding: '15px 15px 15px 50px',
                      border: '2px solid #e0e0e0',
                      borderRadius: '12px',
                      fontSize: '1rem',
                      transition: 'border-color 0.3s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#e53935'}
                    onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div style={{ textAlign: 'center' }}>
                <button
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #e53935, #c62828)',
                    color: '#fff',
                    border: 'none',
                    padding: windowWidth <= 768 ? '15px 40px' : '18px 50px',
                    borderRadius: '50px',
                    fontSize: windowWidth <= 768 ? '1.1rem' : '1.2rem',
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
                  }}
                >
                  Envoyer la demande
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EspaceSociete;