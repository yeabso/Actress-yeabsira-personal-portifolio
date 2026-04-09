import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { ExternalLink } from 'lucide-react';
import './Experience.css';

const Experience = () => {
  const { addToRefs } = useIntersectionObserver();

  const experiences = [
    {
      year: 'Present',
      title: 'Tech Project Manager',
      project: 'Tech Industry',
      type: 'Professional',
      description: 'Leading cross-functional teams to deliver innovative technical projects on time and within scope.',
      link: '#'
    },
    {
      year: 'Present',
      title: 'Quality Assurance Manager',
      project: 'Tech Industry',
      type: 'Professional',
      description: 'Ensuring the delivery of high-quality software products through rigorous testing, process improvement, and team management.',
      link: '#'
    },
    {
      year: '2020 - 2024',
      title: 'BSc Software Engineering',
      project: 'Wollo University',
      type: 'Education',
      description: 'Graduated with a comprehensive degree in Software Engineering, establishing a strong foundation in modern technology and system design.',
      link: '#'
    },
    {
      year: '2025 - Present ',
      title: 'Commercial Model & Actor',
      project: 'Various Brands',
      type: 'Advertisements',
      description: 'Featured in national television commercials and digital music videos showcasing versatile acting abilities.',
      link: '#'
    },
    {
      year: '2020 - 2024',
      title: 'Lead Actress And Vice Presidant ',
      project: 'ሙዳይ ወሎ የጥበብ ማዕድ Theater Club',
      type: 'Theater',
      description: 'Performed as lead in multiple stage productions at Wollo University. Served as Vice President guiding creative direction.',
      link: '#'
    },
    {
      year: '2024',
      title: 'Program Host ',
      project: 'Wollo University Fashion Show ',
      type: 'Hosting',
      description: 'Performed as a Programm Host at Wollo University. having a certeficate for performance .',
      link: '#'
    },
    {
      year: '2022',
      title: 'Supporting Role',
      project: 'Hager Fikir Theate  ሃገር ፍቅር ቴአትር ቤት',
      type: 'Theater & Series',
      description: 'Collaborated with historic Hager Fikir Theater for historical drama series and localized stage plays.',
      link: '#'
    },
    {
      year: '2019',
      title: 'Actor in Training',
      project: 'Laureate Acting School',
      type: 'Short Films',
      description: 'Participated in multiple student short films, mastering on-screen projection, character building, and script analysis.',
      link: '#'
    }
  ];

  return (
    <section id="experience" className="experience section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h2 ref={addToRefs} className="fade-in">Professional <span className="text-gold">Journey</span></h2>
          <p ref={addToRefs} className="fade-in stagger-1">A timeline of my career across technology, stage, and screen.</p>
        </div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div
              key={index}
              ref={addToRefs}
              className={`timeline-item fade-in stagger-${(index % 3) + 1}`}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-year">{exp.year}</div>
                <h3 className="timeline-title">{exp.title}</h3>
                <h4 className="timeline-project">
                  {exp.project}
                  <span className="badge">{exp.type}</span>
                </h4>
                <p className="timeline-desc">{exp.description}</p>
                {exp.link && (
                  <a href={exp.link} className="timeline-link" target="_blank" rel="noreferrer">
                    View Project <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
