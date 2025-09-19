import React, { useState } from 'react';
import { FiStar, FiUser, FiBriefcase, FiMessageCircle } from 'react-icons/fi';

const Testimonials = () => {
  const [activeTab, setActiveTab] = useState('candidates');

  const candidateTestimonials = [
    {
      name: "Marie Dubois",
      position: "Développeuse Full Stack",
      company: "TechCorp SA",
      text: "Swiss Jobs m'a aidée à trouver le poste de mes rêves en moins de 3 semaines. L'accompagnement personnalisé fait vraiment la différence.",
      rating: 5,
      avatar: "Mari.jpg"
    },
    {
      name: "Jean-Luc Martin",
      position: "Chef de Projet Digital",
      company: "SwissBank",
      text: "Une équipe professionnelle qui comprend vraiment les besoins du marché suisse. Recommandé sans hésitation !",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Sophie Chen",
      position: "Ingénieure DevOps",
      company: "CloudTech",
      text: "Processus transparent et efficace. J'ai été impressionnée par la qualité des opportunités proposées.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    }
  ];

  const clientTestimonials = [
    {
      company: "TechCorp SA",
      contact: "Pierre Müller, DRH",
      text: "Swiss Jobs nous a permis de recruter des talents exceptionnels. Leur expertise du marché suisse est inégalée.",
      logo: "https://via.placeholder.com/120x60/e53935/ffffff?text=TechCorp"
    },
    {
      company: "SwissBank",
      contact: "Anna Weber, Directrice Talent",
      text: "Partenaire de confiance depuis 3 ans. Ils comprennent parfaitement nos besoins en recrutement.",
      logo: "https://via.placeholder.com/120x60/2196f3/ffffff?text=SwissBank"
    },
    {
      company: "CloudTech",
      contact: "Marc Rossi, CEO",
      text: "Efficacité remarquable et candidats de qualité. Swiss Jobs est notre partenaire privilégié.",
      logo: "https://via.placeholder.com/120x60/4caf50/ffffff?text=CloudTech"
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FiStar
        key={i}
        style={{
          color: i < rating ? '#ffd700' : '#ddd',
          fill: i < rating ? '#ffd700' : 'none',
          fontSize: '16px'
        }}
      />
    ));
  };

  return (
    <section style={{ 
      padding: '100px 20px', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        top: '-50%',
        right: '-20%',
        width: '600px',
        height: '600px',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '50%',
        zIndex: 1
      }} />
      
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <FiMessageCircle style={{ 
            fontSize: '4rem', 
            color: 'rgba(255,255,255,0.8)',
            marginBottom: '20px'
          }} />
          <h2 style={{
            fontSize: '3rem',
            color: '#fff',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: '700',
            marginBottom: '20px',
            textShadow: '0 2px 10px rgba(0,0,0,0.3)'
          }}>
            Témoignages
          </h2>
          <p style={{
            fontSize: '1.2rem',
            color: 'rgba(255,255,255,0.9)',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Découvrez ce que nos candidats et partenaires disent de leur expérience avec Swiss Jobs
          </p>
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '50px',
          gap: '15px',
          flexWrap: 'wrap',
          padding: '0 10px'
        }}>
          <button
            onClick={() => setActiveTab('candidates')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 20px',
              background: activeTab === 'candidates' ? '#fff' : 'rgba(255,255,255,0.2)',
              color: activeTab === 'candidates' ? '#333' : '#fff',
              border: 'none',
              borderRadius: '50px',
              fontSize: '0.95rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(10px)',
              boxShadow: activeTab === 'candidates' ? '0 8px 25px rgba(0,0,0,0.2)' : 'none'
            }}
          >
            <FiUser />
            Ce que disent nos candidats
          </button>
          <button
            onClick={() => setActiveTab('clients')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 20px',
              background: activeTab === 'clients' ? '#fff' : 'rgba(255,255,255,0.2)',
              color: activeTab === 'clients' ? '#333' : '#fff',
              border: 'none',
              borderRadius: '50px',
              fontSize: '0.95rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(10px)',
              boxShadow: activeTab === 'clients' ? '0 8px 25px rgba(0,0,0,0.2)' : 'none'
            }}
          >
            <FiBriefcase />
            Avis des entreprises partenaires
          </button>
        </div>

        {/* Testimonials Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '0 10px'
        }}>
          {activeTab === 'candidates' ? (
            candidateTestimonials.map((testimonial, index) => (
              <div
                key={index}
                style={{
                  background: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '20px',
                  padding: '30px',
                  boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  transition: 'transform 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      marginRight: '15px',
                      objectFit: 'cover'
                    }}
                  />
                  <div>
                    <h4 style={{ margin: '0 0 5px 0', color: '#333', fontWeight: '600' }}>
                      {testimonial.name}
                    </h4>
                    <p style={{ margin: '0', color: '#666', fontSize: '0.9rem' }}>
                      {testimonial.position} • {testimonial.company}
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', marginBottom: '15px' }}>
                  {renderStars(testimonial.rating)}
                </div>
                <p style={{
                  color: '#555',
                  lineHeight: '1.6',
                  fontSize: '1rem',
                  fontStyle: 'italic',
                  margin: '0'
                }}>
                  "{testimonial.text}"
                </p>
              </div>
            ))
          ) : (
            clientTestimonials.map((testimonial, index) => (
              <div
                key={index}
                style={{
                  background: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '20px',
                  padding: '30px',
                  boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  transition: 'transform 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, #e53935, #8e24aa)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 15px',
                    boxShadow: '0 8px 25px rgba(229, 57, 53, 0.3)'
                  }}>
                    <FiBriefcase style={{ fontSize: '1.8rem', color: '#fff' }} />
                  </div>
                  <h4 style={{ margin: '0 0 5px 0', color: '#333', fontWeight: '600' }}>
                    {testimonial.company}
                  </h4>
                  <p style={{ margin: '0', color: '#666', fontSize: '0.9rem' }}>
                    {testimonial.contact}
                  </p>
                </div>
                <p style={{
                  color: '#555',
                  lineHeight: '1.6',
                  fontSize: '1rem',
                  fontStyle: 'italic',
                  margin: '0',
                  textAlign: 'center'
                }}>
                  "{testimonial.text}"
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;