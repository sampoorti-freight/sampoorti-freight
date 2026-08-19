import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const teamData = [
  {
    id: 1,
    name: 'Alexander Morgan',
    title: 'CO-FOUNDER, PRESIDENT',
    desc: 'With over 25 years of experience in international supply chain management, Alexander leads SAMPOORTI’s global strategy and expansion initiatives.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Sarah Chen',
    title: 'CO-FOUNDER, COO',
    desc: 'Sarah oversees daily worldwide operations, ensuring our ground, ocean, and air freight networks maintain their industry-leading efficiency.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Michael Anderson',
    title: 'MARKETING DIRECTOR',
    desc: 'Michael drives our brand strategy, client relations, and digital innovation, keeping SAMPOORTI at the forefront of the logistics industry.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1000&auto=format&fit=crop',
  }
];

const AboutTeam = () => {
  return (
    <section className="about-team">
      <div className="container">
        <div className="section-title-wrapper">
          <h2 className="section-title">Our Team</h2>
        </div>
        
        <div className="team-grid">
          {teamData.map((member) => (
            <div key={member.id} className="team-card">
              <img src={member.image} alt={member.name} className="team-card-image" />
              <div className="team-card-content">
                <h3>{member.name}</h3>
                <span className="team-card-title">{member.title}</span>
                <p className="team-card-desc">{member.desc}</p>
                <div className="team-socials">
                  <a href="#" className="team-social-icon"><Facebook size={18} /></a>
                  <a href="#" className="team-social-icon"><Twitter size={18} /></a>
                  <a href="#" className="team-social-icon"><Linkedin size={18} /></a>
                  <a href="#" className="team-social-icon"><Instagram size={18} /></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutTeam;
