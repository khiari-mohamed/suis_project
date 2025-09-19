import React from 'react';
import { FiAward } from 'react-icons/fi';

const MediaMentions = () => {
  const mediaLogos = [
    'parle/0b837fe1ed53f7cd05f2eb7aefb881ac.png',
    'parle/1d2b2dd63582e10508e21b1cab3114bf.png',
    'parle/2da97b25e271367dfc951655aca64220.png',
    'parle/4b6f9f78fa0e2cfd8411f87c93f999d7.jpg',
    'parle/8520377d785261450a392ffe0107296c.jpg'
  ];

  return (
    <section style={{ padding: '80px 10px 0 10px', background: '#f8f9fa' }}>
      {/* Section Title */}
      <div style={{ 
        textAlign: 'center', 
        marginBottom: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '15px',
        flexWrap: 'wrap',
        padding: '0 10px'
      }}>
        <FiAward style={{ 
          fontSize: 'clamp(2rem, 5vw, 3rem)', 
          color: '#e53935' 
        }} />
        <h2 style={{
          fontSize: 'clamp(1.8rem, 5vw, 3rem)',
          color: '#333',
          margin: '0',
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: '700'
        }}>Ils parlent de nous</h2>
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gridAutoRows: 'minmax(300px, auto)',
        gap: '2px',
        maxWidth: '100%'
      }}>
        {/* Row 1 */}
        <div style={{
          background: '#fff',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <img
            src={mediaLogos[4]}
            alt="Media 5"
            style={{
              maxWidth: '80%',
              maxHeight: '80%',
              objectFit: 'contain',
              transition: 'transform 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          />
        </div>
        
        <div style={{
          background: '#fff',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <img
            src={mediaLogos[0]}
            alt="Media 1"
            style={{
              maxWidth: '80%',
              maxHeight: '80%',
              objectFit: 'contain',
              transition: 'transform 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          />
        </div>
        
        <div style={{
          background: '#fff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '40px 20px',
          textAlign: 'center'
        }}>
          <h3 style={{
            fontSize: '1.8rem',
            color: '#333',
            margin: '0',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: '400'
          }}>Notre expertise reconnue</h3>
        </div>
        
        <div style={{
          background: '#fff',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <img
            src={mediaLogos[1]}
            alt="Media 2"
            style={{
              maxWidth: '80%',
              maxHeight: '80%',
              objectFit: 'contain',
              transition: 'transform 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          />
        </div>
        
        {/* Row 2 */}
        <div style={{
          background: '#fff',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <img
            src={mediaLogos[2]}
            alt="Media 3"
            style={{
              maxWidth: '80%',
              maxHeight: '80%',
              objectFit: 'contain',
              transition: 'transform 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          />
        </div>
        
        <div style={{
          background: '#fff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '40px 20px',
          textAlign: 'center'
        }}>
          <h3 style={{
            fontSize: '1.8rem',
            color: '#333',
            margin: '0',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: '400'
          }}>Médias de référence</h3>
        </div>
        
        <div style={{
          background: '#fff',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <img
            src={mediaLogos[3]}
            alt="Media 4"
            style={{
              maxWidth: '80%',
              maxHeight: '80%',
              objectFit: 'contain',
              transition: 'transform 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          />
        </div>
        
        <div style={{
          background: '#fff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '40px 20px',
          textAlign: 'center'
        }}>
          <h3 style={{
            fontSize: '1.8rem',
            color: '#333',
            margin: '0',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: '400'
          }}>Confiance établie</h3>
        </div>
      </div>
    </section>
  );
};

export default MediaMentions;