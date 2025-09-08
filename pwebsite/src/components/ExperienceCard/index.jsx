import React from 'react';
import './styles.css';

// ExperienceCard component displays individual work experience details
const ExperienceCard = ({ experience }) => {
  return (
    <article className="experience-card">
      <h3 className="experience-title">{experience.role}</h3>
      <p className="experience-company">{experience.company}</p>
      <time className="experience-dates">{experience.dates}</time>
      <ul className="experience-achievements">
        {experience.achievements.map((achievement, index) => (
          <li key={index}>{achievement}</li>
        ))}
      </ul>
    </article>
  );
};

export default ExperienceCard;