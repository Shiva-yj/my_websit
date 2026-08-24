import './AboutSection.css';

function AboutSection() {
  return (
    <section id='about' className='about-section'>
      <div className='about-wrapper container'>
        <div className='about-image'>
          <img src='/img.jpeg' alt='Shivaneshan Y J' />
        </div>
        <div className='about-copy'>
          <h1>About Me</h1>
          <p>Hi! I'm shivaneshan Y J 😎 , a developer based from ✨MSRUAS, a software engineering student .</p>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
