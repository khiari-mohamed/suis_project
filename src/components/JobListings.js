import React, { useState } from 'react';
import { FiMapPin, FiClock, FiDollarSign, FiBookmark, FiFilter } from 'react-icons/fi';
import './JobListings.css';

const jobsData = [
  {
    id: 1,
    title: 'Développeur Full Stack',
    company: 'TechCorp SA',
    location: 'Genève',
    salary: '80,000 - 120,000 CHF',
    type: 'CDI',
    posted: '2 jours',
    description: 'Rejoignez notre équipe dynamique pour développer des applications web innovantes...'
  },
  {
    id: 2,
    title: 'Chef de Projet Digital',
    company: 'SwissBank',
    location: 'Zurich',
    salary: '90,000 - 130,000 CHF',
    type: 'CDI',
    posted: '1 jour',
    description: 'Pilotez la transformation digitale de nos services bancaires...'
  },
  {
    id: 3,
    title: 'Ingénieur DevOps',
    company: 'CloudTech',
    location: 'Lausanne',
    salary: '85,000 - 115,000 CHF',
    type: 'CDI',
    posted: '3 jours',
    description: 'Optimisez notre infrastructure cloud et nos processus de déploiement...'
  }
];

const JobListings = () => {
  const [savedJobs, setSavedJobs] = useState(new Set());

  const toggleSaveJob = (jobId) => {
    const newSavedJobs = new Set(savedJobs);
    if (newSavedJobs.has(jobId)) {
      newSavedJobs.delete(jobId);
    } else {
      newSavedJobs.add(jobId);
    }
    setSavedJobs(newSavedJobs);
  };

  return (
    <section className="job-listings section">
      <div className="container">
        <div className="listings-header">
          <h2 className="section-title">Offres d'emploi récentes</h2>
          <div className="listings-controls">
            <button className="btn btn-outline">
              <FiFilter />
              Filtres
            </button>
          </div>
        </div>

        <div className="jobs-grid">
          {jobsData.map((job) => (
            <div key={job.id} className="job-card">
              <div className="job-header">
                <div className="job-main-info">
                  <h3 className="job-title">{job.title}</h3>
                  <p className="job-company">{job.company}</p>
                </div>
                <button 
                  className={`save-btn ${savedJobs.has(job.id) ? 'saved' : ''}`}
                  onClick={() => toggleSaveJob(job.id)}
                >
                  <FiBookmark />
                </button>
              </div>

              <div className="job-meta">
                <div className="job-meta-item">
                  <FiMapPin />
                  <span>{job.location}</span>
                </div>
                <div className="job-meta-item">
                  <FiDollarSign />
                  <span>{job.salary}</span>
                </div>
                <div className="job-meta-item">
                  <FiClock />
                  <span>{job.type}</span>
                </div>
              </div>

              <p className="job-description">{job.description}</p>

              <div className="job-footer">
                <span className="job-posted">Il y a {job.posted}</span>
                <button className="btn btn-primary">
                  Postuler
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="listings-footer">
          <button className="btn btn-outline btn-large">
            Voir toutes les offres
          </button>
        </div>
      </div>
    </section>
  );
};

export default JobListings;