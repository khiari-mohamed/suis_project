import React from 'react';
import { FiCalendar, FiArrowRight, FiBookOpen } from 'react-icons/fi';

const BlogSection = () => {
  const blogPosts = [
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
      excerpt: 'Découvrez comment le réseautage peut transformer votre recherche d\'emploi en Suisse. Ce guide complet vous présente les événements incontournables, les plateformes clés et des conseils pratiques.',
      readTime: '7 min'
    }
  ];

  return (
    <section style={{
      padding: '100px 20px',
      background: '#f8f9fa'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '15px',
            marginBottom: '20px'
          }}>
            <FiBookOpen style={{
              fontSize: '3rem',
              color: '#e53935'
            }} />
            <h2 style={{
              fontSize: '3rem',
              color: '#333',
              margin: '0',
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: '700'
            }}>
              Nos Dernières Actualités
            </h2>
          </div>
          
          <div style={{
            width: '100px',
            height: '4px',
            background: 'linear-gradient(135deg, #e53935, #ef5350)',
            margin: '0 auto',
            borderRadius: '2px'
          }} />
        </div>

        {/* Blog Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '40px',
          marginBottom: '60px'
        }}>
          {blogPosts.map((post) => (
            <article
              key={post.id}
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
                height: '160px',
                overflow: 'hidden'
              }}>
                <img
                  src={post.image}
                  alt={post.title}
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
                  padding: '5px 12px',
                  borderRadius: '20px',
                  fontSize: '0.8rem',
                  fontWeight: '500'
                }}>
                  {post.readTime}
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '20px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '15px',
                  color: '#666',
                  fontSize: '0.9rem'
                }}>
                  <FiCalendar style={{ fontSize: '16px' }} />
                  {post.date}
                </div>

                <h3 style={{
                  fontSize: '1.2rem',
                  fontWeight: '600',
                  color: '#333',
                  marginBottom: '10px',
                  lineHeight: '1.3',
                  fontFamily: 'Montserrat, sans-serif'
                }}>
                  {post.title}
                </h3>

                <p style={{
                  color: '#666',
                  lineHeight: '1.5',
                  marginBottom: '15px',
                  fontSize: '0.9rem'
                }}>
                  {post.excerpt}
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

        {/* View All Button */}
        <div style={{ textAlign: 'center' }}>
          <button style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            padding: '18px 40px',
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
            Voir toutes les actualités
            <FiArrowRight style={{ fontSize: '20px' }} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;