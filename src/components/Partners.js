import React, { useEffect, useRef, useState } from 'react';
import { FiUsers } from 'react-icons/fi';

const Partners = () => {
  const partners = [
    'sec/05bac14a8f90e776a6af9d1ee9034891.png',
    'sec/1fb976151e8bf80f188dd2572176a54c.png',
    'sec/878427e0f8b43f0b87e15bf2a80c94fd.png',
    'sec/cd9e75a5882afd1f1572662ef1cc9d02.png'
  ];

  const duplicatedPartners = [...partners, ...partners];
  const [offset, setOffset] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset(prev => {
        const newOffset = prev + 1;
        const containerWidth = containerRef.current.scrollWidth / 2;
        return newOffset >= containerWidth ? 0 : newOffset;
      });
    }, 15);

    return () => clearInterval(interval);
  }, []);

  return (
    <section style={{ padding: '80px 20px', textAlign: 'center', background: '#f8f9fa' }}>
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
          fontSize: '2.5rem', 
          margin: '0', 
          color: '#333',
          fontFamily: 'Montserrat, sans-serif'
        }}>
          Partenaires Engagés
        </h2>
      </div>
      
      <p style={{ 
        fontSize: '1.1rem', 
        color: '#666', 
        maxWidth: '800px', 
        margin: '0 auto 40px',
        lineHeight: '1.6'
      }}>
        Chez Swiss Jobs, nous tissons des liens de confiance avec des entreprises de renom. 
        Elles nous choisissent pour notre expertise et notre capacité à identifier les talents qui feront la différence.
      </p>
      
      <h3 style={{ 
        fontSize: '1.3rem', 
        marginBottom: '40px', 
        color: '#e53935',
        fontWeight: '600'
      }}>
        Ils nous font confiance pour leurs besoins en recrutement
      </h3>

      <div style={{ width: '100%', overflow: 'hidden' }}>
        <div
          ref={containerRef}
          style={{
            display: 'flex',
            gap: '40px',
            transform: `translateX(-${offset}px)`,
            transition: 'none'
          }}
        >
          {duplicatedPartners.map((partner, index) => (
            <img
              key={index}
              src={partner}
              alt={`Partner ${index + 1}`}
              style={{
                height: '80px',
                width: 'auto',
                objectFit: 'contain',
                flexShrink: 0,
                filter: 'grayscale(100%)',
                opacity: '0.7',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.filter = 'grayscale(0%)';
                e.target.style.opacity = '1';
              }}
              onMouseLeave={(e) => {
                e.target.style.filter = 'grayscale(100%)';
                e.target.style.opacity = '0.7';
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;