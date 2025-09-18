import React from 'react';
import { FiStar, FiUserCheck, FiTrendingUp } from 'react-icons/fi';
import './Cantons.css';

const whyChooseData = [
  {
    icon: FiStar,
    title: 'Opportunités Exclusives',
    description: 'Accédez à un large éventail d\'offres d\'emploi soigneusement sélectionnées auprès des meilleures entreprises suisses.'
  },
  {
    icon: FiUserCheck,
    title: 'Accompagnement Personnalisé',
    description: 'Bénéficiez de conseils d\'experts et d\'un suivi sur mesure pour optimiser votre recherche d\'emploi.'
  },
  {
    icon: FiTrendingUp,
    title: 'Expertise du Marché Suisse',
    description: 'Notre connaissance approfondie du marché du travail suisse est votre meilleur atout pour réussir.'
  }
];

const Cantons = () => {
  return (
    <section className="cantons section">
      <div className="container">
        <h2 className="section-title">
          Pourquoi Choisir Swiss Jobs ?
        </h2>
        
        <div className="cantons-grid">
          {whyChooseData.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={index} className="canton-card">
                <div className="canton-header">
                  <div className="canton-badge">
                    <IconComponent />
                  </div>
                  <h3 className="canton-name">{item.title}</h3>
                </div>
                
                <p className="canton-description">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Cantons;