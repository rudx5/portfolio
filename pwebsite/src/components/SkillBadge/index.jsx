
import React from 'react';
import './styles.css';

// SkillBadge component displays an individual skill badge
const SkillBadge = ({ skill }) => {
  return (
    <span className="skill-badge" role="img" aria-label={skill}>
      {skill}
    </span>
  );
};

export default SkillBadge;