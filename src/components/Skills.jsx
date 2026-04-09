import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './Skills.css';

const Skills = () => {
  const { addToRefs } = useIntersectionObserver();

  const skillCategories = [
    {
      title: "Performance",
      skills: ["Film Acting", "Theater Performance", "Hosting / Presenting", "Singing", "Cultural Dance"]
    },
    {
      title: "Professional",
      skills: ["Public Speaking", "Leadership", "Creative Direction", "Quality Assurance", "UI/UX Design"]
    }
  ];

  return (
    <section id="skills" className="skills section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h2 ref={addToRefs} className="fade-in">My <span className="text-gold">Toolkit</span></h2>
        </div>

        <div className="skills-container">
          {skillCategories.map((cat, index) => (
            <div key={index} ref={addToRefs} className={`skill-category fade-in stagger-${index + 1}`}>
              <h3 className="category-title">{cat.title}</h3>
              <div className="skills-grid">
                {cat.skills.map((skill, i) => (
                  <div key={i} className="skill-item">
                    <span className="skill-dot"></span>
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
