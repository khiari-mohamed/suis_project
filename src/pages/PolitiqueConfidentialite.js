import React, { useState, useEffect } from 'react';
import { FiShield, FiMail, FiLock, FiEye, FiUserCheck, FiClock, FiSettings } from 'react-icons/fi';

const PolitiqueConfidentialite = () => {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const sections = [
    {
      id: 'responsable',
      icon: <FiUserCheck style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: '1. Responsable du traitement',
      content: (
        <div>
          <p><strong>RUBILIS</strong></p>
          <p>Rue de l'Europe, 74200 Thonon-les-Bains, France</p>
          <p>📧 <a href="mailto:contact@swissjobs.fr" style={{ color: '#e53935', textDecoration: 'none' }}>contact@swissjobs.fr</a></p>
        </div>
      )
    },
    {
      id: 'donnees',
      icon: <FiEye style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: '2. Données collectées',
      content: (
        <div>
          <p>Nous pouvons collecter les données suivantes :</p>
          <ul style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
            <li>Prénom et nom</li>
            <li>Adresse e-mail professionnelle</li>
            <li>Fonction et nom de l'entreprise</li>
            <li>Informations relatives à vos besoins en recrutement</li>
          </ul>
        </div>
      )
    },
    {
      id: 'finalite',
      icon: <FiSettings style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: '3. Finalité du traitement',
      content: (
        <div>
          <p>Les données collectées servent à :</p>
          <ul style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
            <li>Vous fournir des informations sur nos offres et services</li>
            <li>Vous proposer un accompagnement personnalisé</li>
            <li>Vous recontacter dans le cadre d'une relation commerciale</li>
          </ul>
        </div>
      )
    },
    {
      id: 'base-legale',
      icon: <FiLock style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: '4. Base légale',
      content: (
        <p>Le traitement est fondé sur votre consentement, donné lors de la soumission du formulaire.</p>
      )
    },
    {
      id: 'destinataires',
      icon: <FiShield style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: '5. Destinataires des données',
      content: (
        <p>Les données sont utilisées exclusivement par Swissjobs.fr. Elles ne sont en aucun cas cédées ou vendues à des tiers.</p>
      )
    },
    {
      id: 'conservation',
      icon: <FiClock style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: '6. Durée de conservation',
      content: (
        <p>Vos données sont conservées pendant une durée maximale de 3 ans après notre dernier contact.</p>
      )
    }
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa', paddingTop: '0' }}>
      {/* Header */}
      <header style={{
        background: 'linear-gradient(135deg, #e53935 0%, #8e24aa 100%)',
        padding: windowWidth <= 768 ? '40px 20px' : '60px 20px',
        textAlign: 'center',
        color: '#fff'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', paddingTop: '80px' }}>
          <FiShield style={{
            fontSize: windowWidth <= 768 ? '3rem' : '4rem',
            marginBottom: '20px',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))'
          }} />
          <h1 style={{
            fontSize: windowWidth <= 768 ? '2.2rem' : '3rem',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: '700',
            marginBottom: '15px',
            textShadow: '0 2px 4px rgba(0,0,0,0.2)'
          }}>
            Politique de confidentialité
          </h1>
          <p style={{
            fontSize: windowWidth <= 768 ? '1rem' : '1.2rem',
            opacity: '0.9',
            fontWeight: '500'
          }}>
            Swissjobs.fr
          </p>
          <p style={{
            fontSize: '0.9rem',
            opacity: '0.8',
            marginTop: '10px'
          }}>
            Dernière mise à jour : juin 2025
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ padding: '60px 20px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {/* Introduction */}
          <section style={{
            background: '#fff',
            padding: windowWidth <= 768 ? '30px 25px' : '40px',
            borderRadius: '15px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            marginBottom: '40px',
            border: '1px solid #e0e0e0'
          }}>
            <p style={{
              fontSize: '1.1rem',
              lineHeight: '1.7',
              color: '#333',
              margin: '0'
            }}>
              Chez Swissjobs.fr, la protection de vos données personnelles est une priorité. Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons les informations que vous nous transmettez, notamment via nos formulaires de contact ou de génération de leads (LinkedIn Ads ou site web).
            </p>
          </section>

          {/* Sections */}
          {sections.map((section, index) => (
            <section
              key={section.id}
              style={{
                background: '#fff',
                padding: windowWidth <= 768 ? '30px 25px' : '40px',
                borderRadius: '15px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                marginBottom: '30px',
                border: '1px solid #e0e0e0',
                transition: 'all 0.3s ease'
              }}
            >
              <header style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                marginBottom: '20px',
                paddingBottom: '15px',
                borderBottom: '2px solid #f0f0f0'
              }}>
                {section.icon}
                <h2 style={{
                  fontSize: '1.4rem',
                  fontWeight: '600',
                  color: '#1a237e',
                  margin: '0',
                  fontFamily: 'Montserrat, sans-serif'
                }}>
                  {section.title}
                </h2>
              </header>
              <div style={{
                fontSize: '1rem',
                lineHeight: '1.7',
                color: '#555'
              }}>
                {section.content}
              </div>
            </section>
          ))}

          {/* Rights Section */}
          <section style={{
            background: 'linear-gradient(135deg, #f8f9fa 0%, #e3f2fd 100%)',
            padding: windowWidth <= 768 ? '30px 25px' : '40px',
            borderRadius: '15px',
            border: '2px solid #e53935',
            marginBottom: '30px'
          }}>
            <header style={{
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              marginBottom: '20px'
            }}>
              <FiUserCheck style={{ fontSize: '1.5rem', color: '#e53935' }} />
              <h2 style={{
                fontSize: '1.4rem',
                fontWeight: '600',
                color: '#1a237e',
                margin: '0',
                fontFamily: 'Montserrat, sans-serif'
              }}>
                7. Vos droits
              </h2>
            </header>
            <p style={{ fontSize: '1rem', lineHeight: '1.7', color: '#555', marginBottom: '15px' }}>
              Conformément au RGPD, vous disposez des droits suivants :
            </p>
            <ul style={{ paddingLeft: '20px', lineHeight: '1.8', color: '#555', marginBottom: '20px' }}>
              <li>Droit d'accès, de rectification, de suppression</li>
              <li>Droit d'opposition ou de limitation du traitement</li>
              <li>Droit de retrait du consentement à tout moment</li>
            </ul>
            <div style={{
              background: '#fff',
              padding: '20px',
              borderRadius: '10px',
              border: '1px solid #e0e0e0',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <FiMail style={{ fontSize: '1.2rem', color: '#e53935' }} />
              <span style={{ color: '#555' }}>Pour exercer vos droits, contactez-nous à :</span>
              <a href="mailto:contact@swissjobs.fr" style={{
                color: '#e53935',
                textDecoration: 'none',
                fontWeight: '600'
              }}>
                contact@swissjobs.fr
              </a>
            </div>
          </section>

          {/* Additional Sections */}
          <section style={{
            background: '#fff',
            padding: windowWidth <= 768 ? '30px 25px' : '40px',
            borderRadius: '15px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            marginBottom: '30px',
            border: '1px solid #e0e0e0'
          }}>
            <h2 style={{
              fontSize: '1.4rem',
              fontWeight: '600',
              color: '#1a237e',
              marginBottom: '15px',
              fontFamily: 'Montserrat, sans-serif'
            }}>
              8. Cookies
            </h2>
            <p style={{ fontSize: '1rem', lineHeight: '1.7', color: '#555', margin: '0' }}>
              Notre site peut utiliser des cookies à des fins de navigation, statistiques ou marketing. Vous pouvez à tout moment les désactiver via les paramètres de votre navigateur.
            </p>
          </section>

          <section style={{
            background: '#fff',
            padding: windowWidth <= 768 ? '30px 25px' : '40px',
            borderRadius: '15px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            border: '1px solid #e0e0e0'
          }}>
            <h2 style={{
              fontSize: '1.4rem',
              fontWeight: '600',
              color: '#1a237e',
              marginBottom: '15px',
              fontFamily: 'Montserrat, sans-serif'
            }}>
              9. Modifications
            </h2>
            <p style={{ fontSize: '1rem', lineHeight: '1.7', color: '#555', margin: '0' }}>
              Cette politique peut être modifiée à tout moment. La version en ligne fait foi.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};

export default PolitiqueConfidentialite;