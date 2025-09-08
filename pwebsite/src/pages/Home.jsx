
import React, { useEffect, useState } from 'react';
import './Home.css'; // Assuming you have a CSS file for Home styles
import SkillBadge from '../components/SkillBadge';
import projectsData from '../data/projects';

const Home = () => {
  const [typedLines, setTypedLines] = useState([]);
  const introLines = [
    "Hello, I'm [Your Name]", // TODO: replace with your name
    "A passionate Web Developer",
    "Welcome to my portfolio!",
  ];

  useEffect(() => {
    introLines.forEach((line, index) => {
      setTimeout(() => {
        setTypedLines((prev) => [...prev, line]);
      }, index * 2000); // Staggered typing effect
    });
  }, []);

  return (
    <div className="home-container">
      <div className="terminal">
        <div className="terminal-content">
          {typedLines.map((line, index) => (
            <div key={index} className="terminal-line">
              {line}
            </div>
          ))}
        </div>
      </div>
      <div className="contact-info">
        <p>Email: <a href="mailto:your-email@example.com">your-email@example.com</a></p> {/* TODO: replace with your email */}
        <p>Phone: <a href="tel:+1234567890">+1234567890</a></p> {/* TODO: replace with your phone */}
        <p>University: <a href="https://www.university.edu" target="_blank" rel="noopener noreferrer">Your University</a></p> {/* TODO: replace with your university */}
      </div>
      <div className="projects-highlight">
        <h2>Highlighted Projects</h2>
        {projectsData.slice(0, 2).map((project) => (
          <div key={project.id} className="project-highlight">
            <h3>{project.title}</h3>
            <p>{project.short}</p>
            <a href={project.links.demo} target="_blank" rel="noopener noreferrer">View Project</a>
          </div>
        ))}
      </div>
      <div className="skills">
        <h2>Skills</h2>
        <div className="skill-badges">
          <SkillBadge skill="JavaScript" />
          <SkillBadge skill="React" />
          <SkillBadge skill="CSS" />
          {/* Add more SkillBadge components as needed */}
        </div>
      </div>
      <div className="actions">
        <a href="/resume" className="btn">Download Resume</a>
        <a href="/contact" className="btn">Contact</a>
      </div>
    </div>
  );
};

export default Home;