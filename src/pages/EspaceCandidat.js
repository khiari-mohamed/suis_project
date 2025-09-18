import React, { useState, useEffect } from 'react';
import { FiSearch, FiMapPin, FiBriefcase, FiClock, FiCalendar, FiEye, FiFilter, FiX } from 'react-icons/fi';

const EspaceCandidat = () => {
  const [filters, setFilters] = useState({
    keyword: '',
    location: '',
    sector: 'Tous secteurs',
    contract: 'Tous types',
    canton: 'Tous cantons',
    experience: 'Tous niveaux',
    languages: [],
    salary: [0, 250000]
  });
  const [showFilters, setShowFilters] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const jobs = [
    {
      id: 1,
      title: 'Agent de Réception en Hôtellerie (H/F) – Station de Montagne, Valais',
      company: 'Station de Montagne',
      location: 'Valais',
      publishDate: '01.09.2025',
      description: 'Pour l\'un de nos clients, un hôtel de renom dans une station de montagne prisée du Valais, nous recherchons un(e) Agent de Réception (H/F) dynamique et accueillant(e) pour la saison d\'hiver et/ou d\'été.',
      contractType: 'Saisonnier',
      workRate: '100%',
      experience: 'Junior (0-2 ans)',
      languages: ['Français', 'Anglais', 'Allemand'],
      salary: '4500 - 5500 CHF/mois',
      sector: 'Tourisme'
    },
    {
      id: 2,
      title: 'Aide-Soignant(e) en EMS (H/F) – Fribourg',
      company: 'EMS La Roseraie',
      location: 'Fribourg',
      publishDate: '01.09.2025',
      description: 'L\'EMS La Roseraie, établissement médico-social accueillant et chaleureux à Fribourg, recherche un(e) Aide-Soignant(e) (H/F) pour accompagner ses résidents au quotidien.',
      contractType: 'CDI',
      workRate: '80-100%',
      experience: 'Junior (0-2 ans)',
      languages: ['Français', 'Allemand'],
      salary: '60000 - 70000 CHF/an',
      sector: 'Santé & Social'
    },
    {
      id: 3,
      title: 'Analyste Crédit Entreprises (H/F) – Zurich',
      company: 'SwissBank',
      location: 'Zurich',
      publishDate: '01.09.2025',
      description: 'Rejoignez le département Crédits aux Entreprises de notre client, une banque de premier plan à Zurich. Il recherche un Analyste Crédit expérimenté pour évaluer les demandes de financement.',
      contractType: 'CDI',
      workRate: '100%',
      experience: 'Confirmé (3-5 ans)',
      languages: ['Allemand', 'Anglais', 'Français'],
      salary: '95000 - 120000 CHF/an',
      sector: 'Finance & Banque'
    }
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa', paddingTop: '0' }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #e53935 0%, #c62828 100%)',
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
            <FiBriefcase style={{ 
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
            Espace Candidat
          </h1>
          <p style={{
            fontSize: windowWidth <= 768 ? '1.1rem' : '1.3rem',
            color: 'rgba(255,255,255,0.9)',
            marginBottom: '40px',
            textShadow: '0 1px 3px rgba(0,0,0,0.3)',
            padding: windowWidth <= 768 ? '0 10px' : '0'
          }}>
            Parcourez nos offres d'emploi exclusives en Suisse et postulez dès aujourd'hui.
          </p>
          <button style={{
            background: 'rgba(255,255,255,0.2)',
            border: '2px solid rgba(255,255,255,0.8)',
            color: '#fff',
            padding: windowWidth <= 768 ? '12px 25px' : '15px 30px',
            borderRadius: '50px',
            fontSize: windowWidth <= 768 ? '1rem' : '1.1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>
            Créer mon profil
          </button>
        </div>
      </section>

      {/* Main Content */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 20px' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: windowWidth <= 1024 ? '1fr' : '350px 1fr', 
          gap: '40px' 
        }}>
          
          {/* Mobile Filter Toggle */}
          {windowWidth <= 1024 && (
            <div style={{
              background: '#fff',
              borderRadius: '15px',
              padding: '15px 20px',
              boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
              marginBottom: '20px'
            }}>
              <button
                onClick={() => setShowFilters(!showFilters)}
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #e53935, #c62828)',
                  color: '#fff',
                  border: 'none',
                  padding: '12px 20px',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  transition: 'all 0.3s ease'
                }}
              >
                <FiFilter />
                {showFilters ? 'Masquer les filtres' : 'Afficher les filtres'}
              </button>
            </div>
          )}

          {/* Filters Sidebar */}
          <div style={{
            background: '#fff',
            borderRadius: '20px',
            padding: windowWidth <= 768 ? '20px' : '30px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            height: 'fit-content',
            position: windowWidth <= 1024 ? 'static' : 'sticky',
            top: '100px',
            marginBottom: windowWidth <= 1024 ? '30px' : '0',
            display: windowWidth <= 1024 ? (showFilters ? 'block' : 'none') : 'block'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '30px'
            }}>
              <FiFilter style={{ fontSize: '1.5rem', color: '#e53935' }} />
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: '#333',
                margin: '0'
              }}>Filtres</h3>
            </div>

            {/* Search Inputs */}
            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>
                Mot-clé (titre)
              </label>
              <div style={{ position: 'relative' }}>
                <FiSearch style={{
                  position: 'absolute',
                  left: '15px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#666',
                  fontSize: '18px'
                }} />
                <input
                  type="text"
                  placeholder="Ex: Développeur React"
                  style={{
                    width: '100%',
                    padding: '12px 15px 12px 45px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '10px',
                    fontSize: '1rem',
                    transition: 'border-color 0.3s ease'
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>
                Lieu (ville)
              </label>
              <div style={{ position: 'relative' }}>
                <FiMapPin style={{
                  position: 'absolute',
                  left: '15px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#666',
                  fontSize: '18px'
                }} />
                <input
                  type="text"
                  placeholder="Ex: Genève, Zurich"
                  style={{
                    width: '100%',
                    padding: '12px 15px 12px 45px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '10px',
                    fontSize: '1rem'
                  }}
                />
              </div>
            </div>

            {/* Dropdowns */}
            {['Secteur d\'activité', 'Type de contrat', 'Canton', 'Niveau d\'expérience'].map((label, index) => (
              <div key={index} style={{ marginBottom: '25px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>
                  {label}
                </label>
                <select style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  background: '#fff'
                }}>
                  <option>Tous {label.toLowerCase().includes('secteur') ? 'secteurs' : 
                              label.toLowerCase().includes('type') ? 'types' :
                              label.toLowerCase().includes('canton') ? 'cantons' : 'niveaux'}</option>
                </select>
              </div>
            ))}

            <button style={{
              width: '100%',
              background: 'linear-gradient(135deg, #e53935, #c62828)',
              color: '#fff',
              border: 'none',
              padding: '15px',
              borderRadius: '10px',
              fontSize: '1.1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}>
              Valider les filtres
            </button>
          </div>

          {/* Job Results */}
          <div>
            {/* Results Header */}
            <div style={{
              display: 'flex',
              flexDirection: windowWidth <= 768 ? 'column' : 'row',
              justifyContent: 'space-between',
              alignItems: windowWidth <= 768 ? 'stretch' : 'center',
              gap: windowWidth <= 768 ? '15px' : '0',
              marginBottom: '30px',
              padding: windowWidth <= 768 ? '20px' : '20px 30px',
              background: '#fff',
              borderRadius: '15px',
              boxShadow: '0 5px 15px rgba(0,0,0,0.08)'
            }}>
              <div>
                <span style={{
                  background: '#e53935',
                  color: '#fff',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '1rem',
                  fontWeight: '600'
                }}>
                  {jobs.length} offre(s) trouvée(s)
                </span>
              </div>
              <div style={{ 
                display: 'flex', 
                gap: '10px',
                flexWrap: 'wrap',
                justifyContent: windowWidth <= 768 ? 'center' : 'flex-start'
              }}>
                {['Pertinence', 'Plus récentes', 'Alphabétique'].map((sort, index) => (
                  <button
                    key={index}
                    style={{
                      padding: windowWidth <= 768 ? '6px 12px' : '8px 16px',
                      border: index === 0 ? '2px solid #e53935' : '2px solid #e0e0e0',
                      background: index === 0 ? '#e53935' : '#fff',
                      color: index === 0 ? '#fff' : '#666',
                      borderRadius: '20px',
                      fontSize: windowWidth <= 768 ? '0.8rem' : '0.9rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {sort}
                  </button>
                ))}
              </div>
            </div>

            {/* Job Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
              {jobs.map((job) => (
                <div
                  key={job.id}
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
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
                    e.currentTarget.style.borderColor = '#e53935';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                    e.currentTarget.style.borderColor = 'transparent';
                  }}
                >
                  <div style={{ padding: windowWidth <= 768 ? '20px' : '30px' }}>
                    <div style={{ 
                      display: 'flex', 
                      flexDirection: windowWidth <= 768 ? 'column' : 'row',
                      justifyContent: 'space-between', 
                      alignItems: windowWidth <= 768 ? 'stretch' : 'flex-start', 
                      gap: windowWidth <= 768 ? '15px' : '0',
                      marginBottom: '20px' 
                    }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                          <span style={{
                            background: '#e53935',
                            color: '#fff',
                            padding: '4px 12px',
                            borderRadius: '15px',
                            fontSize: '0.8rem',
                            fontWeight: '500'
                          }}>
                            {job.contractType}
                          </span>
                          <span style={{
                            background: '#f0f0f0',
                            color: '#666',
                            padding: '4px 12px',
                            borderRadius: '15px',
                            fontSize: '0.8rem'
                          }}>
                            {job.workRate}
                          </span>
                        </div>
                        <h3 style={{
                          fontSize: windowWidth <= 768 ? '1.2rem' : '1.4rem',
                          fontWeight: '600',
                          color: '#333',
                          marginBottom: '10px',
                          lineHeight: '1.3'
                        }}>
                          {job.title}
                        </h3>
                        <div style={{ 
                          display: 'flex', 
                          flexDirection: windowWidth <= 480 ? 'column' : 'row',
                          alignItems: windowWidth <= 480 ? 'flex-start' : 'center', 
                          gap: windowWidth <= 480 ? '8px' : '20px', 
                          marginBottom: '15px' 
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#666' }}>
                            <FiMapPin style={{ fontSize: '16px' }} />
                            <span>{job.location}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#666' }}>
                            <FiCalendar style={{ fontSize: '16px' }} />
                            <span>Publié le: {job.publishDate}</span>
                          </div>
                        </div>
                      </div>
                      <button style={{
                        background: 'linear-gradient(135deg, #e53935, #c62828)',
                        color: '#fff',
                        border: 'none',
                        padding: windowWidth <= 768 ? '10px 20px' : '12px 24px',
                        borderRadius: '25px',
                        fontSize: windowWidth <= 768 ? '0.9rem' : '1rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        transition: 'all 0.3s ease',
                        width: windowWidth <= 768 ? '100%' : 'auto'
                      }}>
                        <FiEye />
                        Voir les détails
                      </button>
                    </div>
                    
                    <p style={{
                      color: '#666',
                      lineHeight: '1.6',
                      marginBottom: '20px'
                    }}>
                      {job.description}
                    </p>
                    
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <FiBriefcase style={{ fontSize: '16px', color: '#e53935' }} />
                        <span style={{ fontSize: '0.9rem', color: '#666' }}>{job.sector}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <FiClock style={{ fontSize: '16px', color: '#e53935' }} />
                        <span style={{ fontSize: '0.9rem', color: '#666' }}>{job.experience}</span>
                      </div>
                      <div style={{
                        background: '#f0f8ff',
                        color: '#0066cc',
                        padding: '6px 12px',
                        borderRadius: '15px',
                        fontSize: '0.9rem',
                        fontWeight: '500'
                      }}>
                        {job.salary}
                      </div>
                    </div>
                  </div>
                </div>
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
              {[1, 2, 3, 4, 5, 6, 7, 8].map((page) => (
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
                    fontSize: windowWidth <= 768 ? '0.9rem' : '1rem',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {page}
                </button>
              ))}
            </div>

            {/* Spontaneous Application */}
            <div style={{
              background: 'linear-gradient(135deg, #f8f9fa 0%, #e3f2fd 100%)',
              padding: windowWidth <= 768 ? '30px 20px' : '40px',
              borderRadius: '20px',
              marginTop: '50px',
              border: '2px solid #e0e0e0'
            }}>
              <h3 style={{
                fontSize: windowWidth <= 768 ? '1.5rem' : '1.8rem',
                fontWeight: '600',
                color: '#333',
                marginBottom: '15px',
                textAlign: 'center'
              }}>
                Déposez votre candidature spontanée
              </h3>
              <p style={{
                color: '#666',
                marginBottom: '30px',
                fontSize: windowWidth <= 768 ? '1rem' : '1.1rem',
                textAlign: 'center',
                padding: windowWidth <= 768 ? '0 10px' : '0'
              }}>
                Aucune offre ne vous correspond ? Laissez-nous votre CV ! Nous vous contacterons dès qu'une opportunité se présente.
              </p>
              
              {/* Application Form */}
              <form style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'left' }}>
                {/* Name Fields */}
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: windowWidth <= 768 ? '1fr' : '1fr 1fr', 
                  gap: '20px', 
                  marginBottom: '20px' 
                }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>
                      Prénom*
                    </label>
                    <input
                      type="text"
                      placeholder="Prénom"
                      style={{
                        width: '100%',
                        padding: '12px 15px',
                        border: '2px solid #e0e0e0',
                        borderRadius: '10px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>
                      Nom*
                    </label>
                    <input
                      type="text"
                      placeholder="Nom"
                      style={{
                        width: '100%',
                        padding: '12px 15px',
                        border: '2px solid #e0e0e0',
                        borderRadius: '10px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                </div>

                {/* Email */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>
                    E-mail*
                  </label>
                  <input
                    type="email"
                    placeholder="exemple@exemple.com"
                    style={{
                      width: '100%',
                      padding: '12px 15px',
                      border: '2px solid #e0e0e0',
                      borderRadius: '10px',
                      fontSize: '1rem'
                    }}
                  />
                </div>

                {/* Phone */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>
                    Numéro de téléphone*
                  </label>
                  <input
                    type="tel"
                    placeholder="00 00 00 00 00"
                    style={{
                      width: '100%',
                      padding: '12px 15px',
                      border: '2px solid #e0e0e0',
                      borderRadius: '10px',
                      fontSize: '1rem'
                    }}
                  />
                </div>

                {/* Cover Letter */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>
                    Lettre de motivation
                  </label>
                  <textarea
                    placeholder="Veuillez ne pas dépasser 200 mots."
                    rows="4"
                    style={{
                      width: '100%',
                      padding: '12px 15px',
                      border: '2px solid #e0e0e0',
                      borderRadius: '10px',
                      fontSize: '1rem',
                      resize: 'vertical'
                    }}
                  />
                </div>

                {/* File Upload */}
                <div style={{ marginBottom: '30px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>
                    Télécharger CV*
                  </label>
                  <div style={{
                    border: '2px dashed #e0e0e0',
                    borderRadius: '10px',
                    padding: '30px',
                    textAlign: 'center',
                    background: '#fafafa'
                  }}>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      style={{ display: 'none' }}
                      id="cv-upload"
                    />
                    <label htmlFor="cv-upload" style={{
                      cursor: 'pointer',
                      color: '#666'
                    }}>
                      <div style={{ marginBottom: '10px' }}>
                        📄 Glissez-déposez votre fichier ici ou cliquez pour sélectionner
                      </div>
                      <div style={{ fontSize: '0.9rem', color: '#999' }}>
                        Formats acceptés: PDF, DOC, DOCX
                      </div>
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <div style={{ textAlign: 'center' }}>
                  <button
                    type="submit"
                    style={{
                      background: 'linear-gradient(135deg, #e53935, #c62828)',
                      color: '#fff',
                      border: 'none',
                      padding: windowWidth <= 768 ? '15px 30px' : '18px 40px',
                      borderRadius: '25px',
                      fontSize: windowWidth <= 768 ? '1rem' : '1.1rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Envoyer la Candidature
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EspaceCandidat;