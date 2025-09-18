import React, { useState, useEffect } from 'react';
import { FiFileText, FiGlobe, FiSettings, FiUsers, FiShield, FiFile, FiLink, FiLock, FiEdit, FiBook } from 'react-icons/fi';

const ConditionsUtilisation = () => {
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
      id: 'objet',
      icon: <FiFileText style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: 'Article 1 : Objet',
      content: (
        <div>
          <p>Les présentes Conditions Générales d'Utilisation (CGU) ont pour objet de définir les modalités de mise à disposition des services du site Swissjobs.fr et les conditions d'utilisation par l'Utilisateur.</p>
          <p>Tout accès et/ou utilisation du site suppose l'acceptation et le respect de l'ensemble des termes des présentes CGU.</p>
        </div>
      )
    },
    {
      id: 'acces',
      icon: <FiGlobe style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: 'Article 2 : Accès au site',
      content: (
        <p>Le site est accessible gratuitement à tout Utilisateur disposant d'un accès à internet. Tous les coûts afférents à l'accès au service, que ce soient les frais matériels, logiciels ou d'accès à internet, sont exclusivement à la charge de l'Utilisateur.</p>
      )
    },
    {
      id: 'services',
      icon: <FiSettings style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: 'Article 3 : Services Fournis',
      content: (
        <div>
          <p>Le site Swissjobs.fr a pour vocation de :</p>
          <ul style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
            <li>Publier des offres d'emploi en Suisse</li>
            <li>Mettre en relation des candidats et des entreprises</li>
            <li>Fournir des informations et des conseils sur le marché du travail suisse</li>
            <li>Permettre aux candidats de déposer leur CV via des formulaires</li>
          </ul>
        </div>
      )
    },
    {
      id: 'responsabilite-utilisateur',
      icon: <FiUsers style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: 'Article 4 : Responsabilité de l\'Utilisateur',
      content: (
        <div>
          <p>L'Utilisateur est responsable des informations qu'il communique (CV, formulaires, etc.). Il s'engage à fournir des informations exactes, complètes et à jour.</p>
          <p>L'Utilisateur s'engage à ne pas utiliser le site à des fins illégales ou interdites par les présentes CGU.</p>
        </div>
      )
    },
    {
      id: 'responsabilite-editeur',
      icon: <FiShield style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: 'Article 5 : Responsabilité de l\'Éditeur',
      content: (
        <div>
          <p>Swissjobs.fr met en œuvre tous les moyens raisonnables à sa disposition pour assurer un accès de qualité au service, mais n'est tenu à aucune obligation d'y parvenir. L'éditeur ne peut être tenu responsable de tout dysfonctionnement du réseau ou des serveurs qui empêcherait l'accès au service.</p>
          <p>Les informations et/ou documents figurant sur ce site et/ou accessibles par ce site proviennent de sources considérées comme étant fiables. Toutefois, ces informations et/ou documents sont susceptibles de contenir des inexactitudes techniques et des erreurs typographiques.</p>
        </div>
      )
    },
    {
      id: 'propriete',
      icon: <FiFile style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: 'Article 6 : Propriété Intellectuelle',
      content: (
        <p>La structure générale du site Swissjobs.fr, ainsi que les textes, graphiques, images, sons et vidéos la composant, sont la propriété de l'éditeur ou de ses partenaires. Toute représentation et/ou reproduction et/ou exploitation partielle ou totale des contenus et services proposés par le site, par quelque procédé que ce soit, sans l'autorisation préalable et par écrit de RUBILIS et/ou de ses partenaires est strictement interdite.</p>
      )
    },
    {
      id: 'liens',
      icon: <FiLink style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: 'Article 7 : Liens Hypertextes',
      content: (
        <p>Le site peut contenir des liens hypertextes vers d'autres sites présents sur le réseau Internet. Les liens vers ces autres ressources vous font quitter le site Swissjobs.fr. L'éditeur n'est pas responsable du contenu de ces sites tiers.</p>
      )
    },
    {
      id: 'donnees',
      icon: <FiLock style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: 'Article 8 : Données Personnelles',
      content: (
        <p>Dans une logique de respect de la vie privée de ses Utilisateurs, Swissjobs.fr s'engage à ce que la collecte et le traitement d'informations personnelles soient effectués conformément à la réglementation en vigueur. Pour plus d'informations, veuillez consulter notre Politique de Confidentialité.</p>
      )
    },
    {
      id: 'modification',
      icon: <FiEdit style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: 'Article 9 : Modification des CGU',
      content: (
        <p>Swissjobs.fr se réserve la possibilité de modifier, à tout moment et sans préavis, les présentes conditions d'utilisation afin de les adapter aux évolutions du site et/ou de son exploitation.</p>
      )
    },
    {
      id: 'droit',
      icon: <FiBook style={{ fontSize: '1.5rem', color: '#e53935' }} />,
      title: 'Article 10 : Droit applicable',
      content: (
        <p>Tant le présent site que les modalités et conditions de son utilisation sont régis par le droit français, quel que soit le lieu d'utilisation. En cas de contestation éventuelle, et après l'échec de toute tentative de recherche d'une solution amiable, les tribunaux français seront seuls compétents pour connaître de ce litige.</p>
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
            fontSize: windowWidth <= 768 ? '2rem' : '2.8rem',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: '700',
            marginBottom: '15px',
            textShadow: '0 2px 4px rgba(0,0,0,0.2)'
          }}>
            Conditions Générales d'Utilisation (CGU)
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
          {/* Articles */}
          {articles.map((article, index) => (
            <section
              key={article.id}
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
                {article.icon}
                <h2 style={{
                  fontSize: '1.4rem',
                  fontWeight: '600',
                  color: '#1a237e',
                  margin: '0',
                  fontFamily: 'Montserrat, sans-serif'
                }}>
                  {article.title}
                </h2>
              </header>
              <div style={{
                fontSize: '1rem',
                lineHeight: '1.7',
                color: '#555'
              }}>
                {article.content}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
};

export default ConditionsUtilisation;