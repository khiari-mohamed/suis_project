import React, { useState, useEffect } from 'react';
import { FiTarget, FiShield, FiUsers, FiEye, FiZap, FiTrendingUp, FiMapPin, FiPhone, FiMail, FiLinkedin, FiInstagram, FiHeart, FiStar, FiAward } from 'react-icons/fi';

const APropos = () => {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const values = [
    {
      icon: <FiAward style={{ fontSize: '3rem', color: '#e53935' }} />,
      title: 'Expertise',
      description: 'Une connaissance approfondie du marché suisse et de ses spécificités sectorielles.'
    },
    {
      icon: <FiShield style={{ fontSize: '3rem', color: '#e53935' }} />,
      title: 'Intégrité',
      description: 'Transparence, éthique et confidentialité au cœur de toutes nos interactions.'
    },
    {
      icon: <FiUsers style={{ fontSize: '3rem', color: '#e53935' }} />,
      title: 'Partenariat',
      description: 'Une approche collaborative pour construire des relations de confiance à long terme.'
    },
    {
      icon: <FiEye style={{ fontSize: '3rem', color: '#e53935' }} />,
      title: 'Vision',
      description: 'Anticiper les évolutions du marché pour offrir des solutions de recrutement innovantes.'
    },
    {
      icon: <FiHeart style={{ fontSize: '3rem', color: '#e53935' }} />,
      title: 'Engagement',
      description: 'Dédiés à la réussite de nos clients et candidats, nous visons l\'excellence.'
    },
    {
      icon: <FiTrendingUp style={{ fontSize: '3rem', color: '#e53935' }} />,
      title: 'Performance',
      description: 'Des résultats concrets grâce à des processus optimisés et une écoute active.'
    }
  ];

  const founders = [
    { name: 'Youssef', role: 'Tech Visionary', color: '#e53935' },
    { name: 'Claire', role: 'HR Expert', color: '#8e24aa' },
    { name: 'Hamza', role: 'Business Leader', color: '#1976d2' }
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#000', paddingTop: '0', overflow: 'hidden' }}>
      {/* Animated Background */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(45deg, #000 0%, #1a1a2e 50%, #16213e 100%)',
        zIndex: -2
      }}>
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              background: `rgba(229, 57, 53, ${Math.random() * 0.8 + 0.2})`,
              borderRadius: '50%',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animation: `float ${Math.random() * 10 + 10}s infinite linear`,
              animationDelay: Math.random() * 10 + 's'
            }}
          />
        ))}
      </div>

      <style>
        {`
          @keyframes float {
            0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
          }
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
          @keyframes slideInLeft {
            0% { transform: translateX(-100px); opacity: 0; }
            100% { transform: translateX(0); opacity: 1; }
          }
          @keyframes slideInRight {
            0% { transform: translateX(100px); opacity: 0; }
            100% { transform: translateX(0); opacity: 1; }
          }
          @keyframes fadeInUp {
            0% { transform: translateY(50px); opacity: 0; }
            100% { transform: translateY(0); opacity: 1; }
          }
          @keyframes glow {
            0%, 100% { box-shadow: 0 0 20px rgba(229, 57, 53, 0.3); }
            50% { box-shadow: 0 0 40px rgba(229, 57, 53, 0.6); }
          }
        `}
      </style>

      {/* Hero Section */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        background: 'linear-gradient(135deg, rgba(229, 57, 53, 0.1) 0%, rgba(142, 36, 170, 0.1) 100%)'
      }}>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) rotate(${scrollY * 0.1}deg)`,
          width: '800px',
          height: '800px',
          background: 'radial-gradient(circle, rgba(229, 57, 53, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'pulse 4s infinite'
        }} />

        <div style={{
          textAlign: 'center',
          zIndex: 2,
          maxWidth: '900px',
          padding: '0 20px',
          paddingTop: '80px'
        }}>
          <div style={{
            animation: 'fadeInUp 1s ease-out',
            marginBottom: '30px'
          }}>
            <FiStar style={{
              fontSize: windowWidth <= 768 ? '4rem' : '6rem',
              color: '#e53935',
              marginBottom: '20px',
              filter: 'drop-shadow(0 0 20px rgba(229, 57, 53, 0.5))',
              animation: 'glow 3s infinite'
            }} />
          </div>

          <h1 style={{
            fontSize: windowWidth <= 768 ? '3rem' : '5rem',
            background: 'linear-gradient(135deg, #e53935, #8e24aa, #1976d2)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: '900',
            marginBottom: '30px',
            animation: 'slideInLeft 1s ease-out 0.3s both',
            textShadow: '0 0 30px rgba(229, 57, 53, 0.3)'
          }}>
            À Propos de Swiss Jobs
          </h1>

          <p style={{
            fontSize: windowWidth <= 768 ? '1.3rem' : '1.8rem',
            color: '#fff',
            marginBottom: '50px',
            animation: 'slideInRight 1s ease-out 0.6s both',
            textShadow: '0 2px 10px rgba(0,0,0,0.5)',
            lineHeight: '1.6'
          }}>
            Votre partenaire de confiance pour le recrutement et l'avancement de carrière en Suisse. 
            <span style={{ color: '#e53935', fontWeight: '600' }}> Nous connectons l'excellence.</span>
          </p>

          <div style={{
            animation: 'fadeInUp 1s ease-out 0.9s both'
          }}>
            <button style={{
              background: 'linear-gradient(135deg, #e53935, #8e24aa)',
              color: '#fff',
              border: 'none',
              padding: '20px 40px',
              borderRadius: '50px',
              fontSize: '1.2rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 10px 30px rgba(229, 57, 53, 0.3)',
              animation: 'glow 3s infinite'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-5px) scale(1.05)';
              e.target.style.boxShadow = '0 20px 40px rgba(229, 57, 53, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 10px 30px rgba(229, 57, 53, 0.3)';
            }}>
              Découvrir Notre Histoire
            </button>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section style={{
        padding: '100px 20px',
        background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{
              fontSize: windowWidth <= 768 ? '2.5rem' : '3.5rem',
              color: '#fff',
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: '700',
              marginBottom: '30px',
              animation: 'fadeInUp 1s ease-out'
            }}>
              Notre <span style={{ color: '#e53935' }}>Mission</span>
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: windowWidth <= 768 ? '1fr' : '1fr 1fr',
            gap: '60px',
            alignItems: 'center'
          }}>
            <div style={{ animation: 'slideInLeft 1s ease-out' }}>
              <p style={{
                fontSize: '1.3rem',
                color: '#fff',
                lineHeight: '1.8',
                marginBottom: '40px',
                textShadow: '0 2px 10px rgba(0,0,0,0.3)'
              }}>
                Chez Swiss Jobs, notre mission est double : aider les entreprises suisses à trouver les talents exceptionnels qui catalyseront leur croissance, et accompagner les professionnels qualifiés dans la réalisation de leurs ambitions de carrière au sein du marché suisse dynamique et compétitif.
              </p>
              <p style={{
                fontSize: '1.2rem',
                color: 'rgba(255,255,255,0.8)',
                lineHeight: '1.6'
              }}>
                Nous nous engageons à créer des connexions significatives et durables.
              </p>
            </div>

            <div style={{ animation: 'slideInRight 1s ease-out' }}>
              {[
                'Connecter les employeurs avec des profils pertinents',
                'Accompagner les candidats dans leur parcours professionnel',
                'Contribuer au dynamisme du marché de l\'emploi suisse'
              ].map((item, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  marginBottom: '30px',
                  padding: '20px',
                  background: 'rgba(229, 57, 53, 0.1)',
                  borderRadius: '15px',
                  border: '1px solid rgba(229, 57, 53, 0.3)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(229, 57, 53, 0.2)';
                  e.currentTarget.style.transform = 'translateX(10px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(229, 57, 53, 0.1)';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}>
                  <FiTarget style={{ fontSize: '2rem', color: '#e53935', minWidth: '32px' }} />
                  <span style={{ color: '#fff', fontSize: '1.1rem' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section style={{
        padding: '100px 20px',
        background: 'linear-gradient(135deg, rgba(229, 57, 53, 0.1) 0%, rgba(142, 36, 170, 0.1) 100%)'
      }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{
            fontSize: windowWidth <= 768 ? '2.5rem' : '3.5rem',
            color: '#fff',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: '700',
            marginBottom: '50px'
          }}>
            Notre <span style={{ color: '#e53935' }}>Histoire</span>
          </h2>

          <div style={{ marginBottom: '60px' }}>
            <p style={{
              fontSize: '1.4rem',
              color: '#fff',
              lineHeight: '1.8',
              marginBottom: '30px',
              fontStyle: 'italic'
            }}>
              Un jour, presque par hasard, trois chemins se sont croisés autour d'un café à Genève.
            </p>
          </div>

          {/* Founders */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: windowWidth <= 768 ? '1fr' : 'repeat(3, 1fr)',
            gap: '40px',
            marginBottom: '60px'
          }}>
            {founders.map((founder, index) => (
              <div key={index} style={{
                background: `linear-gradient(135deg, ${founder.color}20, ${founder.color}10)`,
                padding: '40px 30px',
                borderRadius: '20px',
                border: `2px solid ${founder.color}40`,
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                animation: `fadeInUp 1s ease-out ${index * 0.2}s both`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px) scale(1.05)';
                e.currentTarget.style.boxShadow = `0 20px 40px ${founder.color}30`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = 'none';
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  background: `linear-gradient(135deg, ${founder.color}, ${founder.color}80)`,
                  borderRadius: '50%',
                  margin: '0 auto 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  color: '#fff',
                  fontWeight: '700'
                }}>
                  {founder.name[0]}
                </div>
                <h3 style={{
                  color: '#fff',
                  fontSize: '1.5rem',
                  marginBottom: '10px',
                  fontWeight: '600'
                }}>
                  {founder.name}
                </h3>
                <p style={{
                  color: founder.color,
                  fontSize: '1.1rem',
                  fontWeight: '500'
                }}>
                  {founder.role}
                </p>
              </div>
            ))}
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.05)',
            padding: '40px',
            borderRadius: '20px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <p style={{
              fontSize: '1.2rem',
              color: '#fff',
              lineHeight: '1.8',
              textAlign: 'left'
            }}>
              C'est ainsi qu'est né SwissJobs : un cabinet fondé par trois rêveurs pragmatiques, décidés à réconcilier efficacité et humanité dans le recrutement.
              <br /><br />
              <span style={{ color: '#e53935', fontWeight: '600' }}>Car pour nous, recruter, ce n'est pas juste remplir un poste.</span>
              <br />
              C'est changer une vie. C'est faire avancer une équipe. C'est écrire un nouveau chapitre, pour un candidat comme pour une entreprise.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section style={{
        padding: '100px 20px',
        background: 'rgba(0,0,0,0.8)'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{
              fontSize: windowWidth <= 768 ? '2.5rem' : '3.5rem',
              color: '#fff',
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: '700',
              marginBottom: '20px'
            }}>
              Nos Valeurs <span style={{ color: '#e53935' }}>Fondamentales</span>
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: windowWidth <= 768 ? '1fr' : windowWidth <= 1024 ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
            gap: '40px'
          }}>
            {values.map((value, index) => (
              <div key={index} style={{
                background: 'linear-gradient(135deg, rgba(229, 57, 53, 0.1), rgba(142, 36, 170, 0.1))',
                padding: '40px 30px',
                borderRadius: '20px',
                textAlign: 'center',
                border: '1px solid rgba(229, 57, 53, 0.3)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                animation: `fadeInUp 1s ease-out ${index * 0.1}s both`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-15px)';
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(229, 57, 53, 0.2), rgba(142, 36, 170, 0.2))';
                e.currentTarget.style.boxShadow = '0 25px 50px rgba(229, 57, 53, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(229, 57, 53, 0.1), rgba(142, 36, 170, 0.1))';
                e.currentTarget.style.boxShadow = 'none';
              }}>
                <div style={{ marginBottom: '25px' }}>
                  {value.icon}
                </div>
                <h3 style={{
                  color: '#fff',
                  fontSize: '1.5rem',
                  marginBottom: '15px',
                  fontWeight: '600'
                }}>
                  {value.title}
                </h3>
                <p style={{
                  color: 'rgba(255,255,255,0.8)',
                  lineHeight: '1.6',
                  fontSize: '1rem'
                }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section style={{
        padding: '100px 20px',
        background: 'linear-gradient(135deg, #e53935, #8e24aa)'
      }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{
            fontSize: windowWidth <= 768 ? '2.5rem' : '3.5rem',
            color: '#fff',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: '700',
            marginBottom: '50px'
          }}>
            Nos Coordonnées
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: windowWidth <= 768 ? '1fr' : 'repeat(3, 1fr)',
            gap: '40px'
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              padding: '40px 30px',
              borderRadius: '20px',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              <FiMapPin style={{ fontSize: '3rem', color: '#fff', marginBottom: '20px' }} />
              <h3 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '15px' }}>Adresse</h3>
              <p style={{ color: 'rgba(255,255,255,0.9)', lineHeight: '1.6' }}>
                RUBILIS, RUE DE L'EUROPE<br />
                74200 THONON LES BAINS<br />
                France
              </p>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.1)',
              padding: '40px 30px',
              borderRadius: '20px',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              <FiPhone style={{ fontSize: '3rem', color: '#fff', marginBottom: '20px' }} />
              <h3 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '15px' }}>Téléphone</h3>
              <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.2rem' }}>
                09 60 07 72 19
              </p>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.1)',
              padding: '40px 30px',
              borderRadius: '20px',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              <FiMail style={{ fontSize: '3rem', color: '#fff', marginBottom: '20px' }} />
              <h3 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '15px' }}>Email</h3>
              <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.2rem' }}>
                contact@swissjobs.fr
              </p>
            </div>
          </div>

          <div style={{
            marginTop: '60px',
            display: 'flex',
            justifyContent: 'center',
            gap: '30px'
          }}>
            <a href="https://www.linkedin.com/company/swissjobs-fr" target="_blank" rel="noopener noreferrer" style={{
              width: '60px',
              height: '60px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(10px)',
              textDecoration: 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
              e.currentTarget.style.transform = 'translateY(-5px) scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
            }}>
              <FiLinkedin style={{ fontSize: '1.5rem', color: '#fff' }} />
            </a>
            <a href="https://www.instagram.com/swissjobs.fr/" target="_blank" rel="noopener noreferrer" style={{
              width: '60px',
              height: '60px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(10px)',
              textDecoration: 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
              e.currentTarget.style.transform = 'translateY(-5px) scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
            }}>
              <FiInstagram style={{ fontSize: '1.5rem', color: '#fff' }} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default APropos;