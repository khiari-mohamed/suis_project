import React, { useState, useEffect } from 'react';
import { FiFileText, FiEdit, FiUser, FiServer, FiFile, FiShield, FiAlertTriangle, FiBook } from 'react-icons/fi';

const MentionsLegales = () => {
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
      id: 'edition',
      icon: <FiEdit style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: '1. Édition du site',
      content: (
        <div>
          <p>Le site Swissjobs.fr est édité par la société <strong>RUBILIS</strong>, société par actions simplifiée au capital de 1 000 euros, dont le siège social est situé RUE DE L'EUROPE, 74200 THONON LES BAINS, France.</p>
          <p><strong>Numéro de téléphone :</strong> 09 60 07 72 19</p>
          <p><strong>Adresse e-mail :</strong> <a href="mailto:contact@swissjobs.fr" style={{ color: '#e53935', textDecoration: 'none' }}>contact@swissjobs.fr</a></p>
        </div>
      )
    },
    {
      id: 'directeur',
      icon: <FiUser style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: '2. Directeur de la publication',
      content: (
        <p>Le Directeur de la publication est le représentant légal de la société RUBILIS.</p>
      )
    },
    {
      id: 'hebergement',
      icon: <FiServer style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: '3. Hébergement',
      content: (
        <div>
          <p>Le site Swissjobs.fr est hébergé par <strong>Hostinger International Ltd.</strong></p>
          <p><strong>Adresse :</strong> 61 Lordou Vironos Street, 6023 Larnaca, Chypre</p>
          <p><strong>Contact :</strong> <a href="https://www.hostinger.fr/contact" target="_blank" rel="noopener noreferrer" style={{ color: '#e53935', textDecoration: 'none' }}>https://www.hostinger.fr/contact</a></p>
        </div>
      )
    },
    {
      id: 'propriete',
      icon: <FiFile style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: '4. Propriété intellectuelle',
      content: (
        <p>L'ensemble de ce site (contenus, textes, images, vidéos et tout autre média) est la propriété exclusive de la société RUBILIS ou fait l'objet d'une autorisation d'utilisation. Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable de RUBILIS.</p>
      )
    },
    {
      id: 'responsabilite',
      icon: <FiAlertTriangle style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: '5. Limitation de responsabilité',
      content: (
        <p>RUBILIS s'efforce d'assurer au mieux de ses possibilités, l'exactitude et la mise à jour des informations diffusées sur ce site. Toutefois, RUBILIS ne saurait être tenue pour responsable des omissions, des inexactitudes et des carences dans la mise à jour, qu'elles soient de son fait ou du fait des tiers partenaires qui lui fournissent ces informations.</p>
      )
    },
    {
      id: 'donnees',
      icon: <FiShield style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: '6. Protection des données personnelles',
      content: (
        <p>Les informations relatives à la collecte et au traitement des données personnelles sont fournies dans la Politique de Confidentialité du site.</p>
      )
    },
    {
      id: 'juridiction',
      icon: <FiBook style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: '7. Droit applicable et attribution de juridiction',
      content: (
        <p>Tout litige en relation avec l'utilisation du site Swissjobs.fr est soumis au droit français. En dehors des cas où la loi ne le permet pas, il est fait attribution exclusive de juridiction aux tribunaux compétents de Thonon-les-Bains.</p>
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
          <FiFileText style={{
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
            Mentions Légales
          </h1>
          <p style={{
            fontSize: '0.9rem',
            opacity: '0.8',
            marginTop: '10px'
          }}>
            Dernière mise à jour : septembre 2025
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
              Conformément aux dispositions de la loi n° 2004-575 du 21 juin 2004 pour la confiance en l'économie numérique, il est précisé aux utilisateurs du site Swissjobs.fr l'identité des différents intervenants dans le cadre de sa réalisation et de son suivi.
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
        </div>
      </main>
    </div>
  );
};

export default MentionsLegales;