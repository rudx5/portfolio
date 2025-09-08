Sure, here's the content for the file `/pwebsite/pwebsite/src/pages/Resume.jsx`:

import React from 'react';
import resumeData from '../data/resume';
import ExperienceCard from '../components/ExperienceCard';
import SkillBadge from '../components/SkillBadge';

const Resume = () => {
  return (
    <div className="resume-container">
      <h1>My Resume</h1>
      <section>
        <h2>Education</h2>
        <ul>
          {resumeData.education.map((edu, index) => (
            <li key={index}>
              <h3>{edu.degree}</h3>
              <p>{edu.institution} - <time>{edu.year}</time></p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Experience</h2>
        {resumeData.experience.map((job, index) => (
          <ExperienceCard key={index} job={job} />
        ))}
      </section>
      <section>
        <h2>Skills</h2>
        <div className="skills-container">
          {resumeData.skills.map((skill, index) => (
            <SkillBadge key={index} skill={skill} />
          ))}
        </div>
      </section>
      <button onClick={() => window.print()}>Download Resume</button>
    </div>
  );
};

export default Resume;