import './AboutPage.css';
import AboutSection from '../components/AboutSection/AboutSection';
import GitHubStats from '../components/GitHubStats/GitHubStats';
import SkillCard from '../components/SkillCard/SkillCard';

const SKILLS = [
  { name: 'Python', level: 'Advanced', icon: '🐍' },
  { name: 'C++', level: 'Advanced', icon: '💻' },
  { name: 'HTML5', level: 'Advanced', icon: '🌐' },
  { name: 'CSS3', level: 'Advanced', icon: '🎨' },
  { name: 'JavaScript', level: 'Intermediate', icon: '⚡' },
  { name: 'React', level: 'Beginner', icon: '⚛️' }
];

const marks = [
  { name: 'Chemistry', value: 0, label: 'Beginner' },
  { name: 'Biology', value: 33, label: 'Intermediate' },
  { name: 'Physics', value: 66, label: 'Advanced' },
  { name: 'Mathematics', value: 100, label: 'Expert' }
];

function About() {
  return (
    <div className='about-page container'>
      <AboutSection />

      <section id='skills' className='skills-section' style={{ marginTop: '40px' }}>
        <h2>Skills</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          {SKILLS.map(s => <SkillCard key={s.name} name={s.name} level={s.level} icon={s.icon} />)}
        </div>
      </section>

      <section style={{ marginTop: '40px' }}>
        <h2>GitHub Activity</h2>
        <GitHubStats username='Shiva-yj' />
      </section>
    </div>
  );
}
export default About;