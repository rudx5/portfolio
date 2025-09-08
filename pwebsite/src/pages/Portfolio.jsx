import React from 'react';
import { useState, useEffect } from 'react';
import projectsData from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import './Portfolio.css';

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    setProjects(projectsData);
  }, []);

  const filteredProjects = filter === 'All' ? projects : projects.filter(project => project.category === filter);

  return (
    <div className="portfolio">
      <h1>My Projects</h1>
      <div className="filter-buttons">
        {['All', 'Web', 'Research', 'Tools'].map(category => (
          <button key={category} onClick={() => setFilter(category)}>{category}</button>
        ))}
      </div>
      <div className="project-grid">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default Portfolio;