import React, { useState, useEffect } from 'react';
import { FiCalendar, FiArrowRight, FiBookOpen } from 'react-icons/fi';

const Actualites = () => {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const articles = [
    {
      id: 1,
      image: 'b1.webp',
      title: 'Travailler à distance pour une entreprise suisse : est-ce possible ?',
      date: '12 septembre 2025',
      excerpt: 'Est-il possible de travailler depuis la France pour une entreprise suisse ? La réponse est nuancée. Décryptage des règles fiscales, sociales et des opportunités.',
      readTime: '5 min'
    },
    {
      id: 2,
      image: 'b2.webp',
      title: 'Startups vs multinationales en Suisse : quel type d\'employeur choisir ?',
      date: '10 septembre 2025',
      excerpt: 'La Suisse offre des opportunités dans les multinationales et les startups. Ce comparatif vous aide à choisir l\'employeur qui correspond à vos ambitions.',
      readTime: '4 min'
    },
    {
      id: 3,
      image: 'b3.webp',
      title: 'Réseauter comme un pro en Suisse : événements, plateformes et bons plans',
      date: '5 septembre 2025',
      excerpt: 'Découvrez comment le réseautage peut transformer votre recherche d\'emploi en Suisse. Ce guide complet vous présente les événements incontournables, les plateformes clés et des conseils pratiques pour développer un réseau professionnel solide et efficace.',
      readTime: '7 min'
    },
    {
      id: 4,
      image: 'b4.webp',
      title: 'Rentrée 2025 en Suisse : le moment clé pour trouver un emploi',
      date: '1 septembre 2025',
      excerpt: 'Septembre est l\'un des meilleurs moments de l\'année pour trouver un emploi en Suisse. Découvrez pourquoi la rentrée est stratégique et quels secteurs recrutent le plus.',
      readTime: '6 min'
    },
    {
      id: 5,
      image: 'b5.webp',
      title: 'Période d\'essai en Suisse : comment la négocier (et éviter les mauvaises surprises)',
      date: '28 août 2025',
      excerpt: 'Découvrez les règles cruciales de la période d\'essai en Suisse : durée, délai de résiliation, aspects légaux et conseils pour naviguer cette étape avec succès.',
      readTime: '5 min'
    },
    {
      id: 6,
      image: 'b6.webp',
      title: 'Les meilleures villes suisses pour les jeunes actifs',
      date: '25 août 2025',
      excerpt: 'Découvrez les villes suisses les plus attractives pour les jeunes actifs en 2025, de Zurich à Berne, et trouvez celle qui correspond le mieux à votre projet de carrière et à votre style de vie.',
      readTime: '8 min'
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
          right: '-20%',
          width: windowWidth <= 768 ? '300px' : '600px',
          height: windowWidth <= 768 ? '300px' : '600px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '50%'
        }} />
        
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '800px', margin: '0 auto', paddingTop: '80px' }}>
          <div style={{ marginBottom: '30px' }}>
            <FiBookOpen style={{ 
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
            Actualités & Conseils RH
          </h1>
          <p style={{
            fontSize: windowWidth <= 768 ? '1.1rem' : '1.3rem',
            color: 'rgba(255,255,255,0.9)',
            marginBottom: '40px',
            textShadow: '0 1px 3px rgba(0,0,0,0.3)',
            padding: windowWidth <= 768 ? '0 10px' : '0'
          }}>
            Restez informé des dernières tendances du marché de l'emploi suisse et recevez des conseils d'experts.
          </p>
        </div>
      </section>

      {/* Articles Section */}
      <section style={{ padding: '80px 20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Articles Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: windowWidth <= 768 ? '1fr' : windowWidth <= 1024 ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
            gap: '40px',
            marginBottom: '60px'
          }}>
            {articles.map((article) => (
              <article
                key={article.id}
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
                    src={article.image}
                    alt={`Illustration pour l'article: ${article.title}`}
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
                    top: '15px',
                    right: '15px',
                    background: 'rgba(229, 57, 53, 0.9)',
                    color: '#fff',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: '500'
                  }}>
                    {article.readTime}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '25px' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '15px',
                    color: '#666',
                    fontSize: '0.9rem'
                  }}>
                    <FiCalendar style={{ fontSize: '16px' }} />
                    {article.date}
                  </div>

                  <h3 style={{
                    fontSize: '1.3rem',
                    fontWeight: '600',
                    color: '#1a237e',
                    marginBottom: '15px',
                    lineHeight: '1.4',
                    fontFamily: 'Montserrat, sans-serif'
                  }}>
                    {article.title}
                  </h3>

                  <p style={{
                    color: '#666',
                    lineHeight: '1.6',
                    marginBottom: '20px',
                    fontSize: '0.95rem'
                  }}>
                    {article.excerpt}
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
                    Lire la suite
                    <FiArrowRight style={{ fontSize: '18px' }} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: windowWidth <= 768 ? '5px' : '10px',
            marginTop: '40px',
            flexWrap: 'wrap'
          }}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((page) => (
              <button
                key={page}
                style={{
                  width: windowWidth <= 768 ? '35px' : '40px',
                  height: windowWidth <= 768 ? '35px' : '40px',
                  border: page === 1 ? 'none' : '2px solid #e0e0e0',
                  background: page === 1 ? '#e53935' : '#fff',
                  color: page === 1 ? '#fff' : '#666',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontWeight: '500',
                  fontSize: windowWidth <= 768 ? '0.8rem' : '0.9rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  if (page !== 1) {
                    e.target.style.borderColor = '#e53935';
                    e.target.style.color = '#e53935';
                  }
                }}
                onMouseLeave={(e) => {
                  if (page !== 1) {
                    e.target.style.borderColor = '#e0e0e0';
                    e.target.style.color = '#666';
                  }
                }}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Actualites;