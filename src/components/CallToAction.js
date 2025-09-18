import React from 'react';
import { FiBriefcase, FiUser } from 'react-icons/fi';

const CallToAction = () => {
  return (
    <section style={{
      padding: '100px 20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        top: '-30%',
        left: '-20%',
        width: '500px',
        height: '500px',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '50%',
        zIndex: 1
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-30%',
        right: '-20%',
        width: '400px',
        height: '400px',
        background: 'rgba(255,255,255,0.03)',
        borderRadius: '50%',
        zIndex: 1
      }} />
      
      <div style={{ 
        position: 'relative', 
        zIndex: 2, 
        maxWidth: '1000px', 
        margin: '0 auto' 
      }}>
        {/* Title */}
        <h2 style={{
          fontSize: '3.5rem',
          color: '#fff',
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: '700',
          marginBottom: '30px',
          textShadow: '0 2px 10px rgba(0,0,0,0.3)',
          lineHeight: '1.2'
        }}>
          Prêt à franchir une nouvelle étape ?
        </h2>
        
        {/* Description */}
        <p style={{
          fontSize: '1.3rem',
          color: 'rgba(255,255,255,0.9)',
          maxWidth: '700px',
          margin: '0 auto 60px',
          lineHeight: '1.6',
          textShadow: '0 1px 3px rgba(0,0,0,0.3)'
        }}>
          Que vous soyez une entreprise à la recherche de talents ou un candidat en quête de nouvelles opportunités, nous sommes là pour vous aider.
        </p>
        
        {/* Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '30px',
          flexWrap: 'wrap'
        }}>
          <button style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '20px 40px',
            background: 'rgba(255,255,255,0.95)',
            color: '#333',
            border: 'none',
            borderRadius: '50px',
            fontSize: '1.1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
            minWidth: '250px',
            justifyContent: 'center'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-5px)';
            e.target.style.boxShadow = '0 15px 35px rgba(0,0,0,0.3)';
            e.target.style.background = '#fff';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)';
            e.target.style.background = 'rgba(255,255,255,0.95)';
          }}>
            <FiBriefcase style={{ fontSize: '20px' }} />
            Nos Services Entreprise
          </button>
          
          <button style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '20px 40px',
            background: 'transparent',
            color: '#fff',
            border: '2px solid rgba(255,255,255,0.8)',
            borderRadius: '50px',
            fontSize: '1.1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(10px)',
            minWidth: '250px',
            justifyContent: 'center'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-5px)';
            e.target.style.background = 'rgba(255,255,255,0.1)';
            e.target.style.borderColor = '#fff';
            e.target.style.boxShadow = '0 15px 35px rgba(0,0,0,0.2)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.background = 'transparent';
            e.target.style.borderColor = 'rgba(255,255,255,0.8)';
            e.target.style.boxShadow = 'none';
          }}>
            <FiUser style={{ fontSize: '20px' }} />
            Déposez votre CV (Candidats)
          </button>
        </div>
      </div>
      
      {/* Bottom wave decoration */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '100px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
        clipPath: 'polygon(0 50%, 100% 80%, 100% 100%, 0% 100%)'
      }} />
    </section>
  );
};

export default CallToAction;