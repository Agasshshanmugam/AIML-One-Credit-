const { useState, useEffect } = React;

function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="App">
      <Nav onNavClick={handleNavClick} />
      <Hero />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav({ onNavClick }) {
  return (
    <nav>
      <ul>
        <li><a onClick={() => onNavClick('hero')} href="#hero">Home</a></li>
        <li><a onClick={() => onNavClick('skills')} href="#skills">Skills</a></li>
        <li><a onClick={() => onNavClick('projects')} href="#projects">Projects</a></li>
        <li><a onClick={() => onNavClick('contact')} href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1>Hi! I'm Agassh S</h1>
        <p>B.E AIML Student at K.S.Rangasamy College of Technology</p>
        <p style={{ fontSize: '1.1rem', marginTop: '0.5rem', opacity: 0.9 }}>Building amazing web experiences</p>
        <button className="cta-button" onClick={() => {
          document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
        }}>
          View My Work
        </button>
      </div>
    </section>
  );
}

function Skills() {
  const skills = [
    { name: 'HTML', icon: '🏗️', description: 'Semantic HTML5 for structured web content' },
    { name: 'CSS', icon: '🎨', description: 'Modern CSS3 with animations and responsive design' },
    { name: 'Java', icon: '☕', description: 'Object-oriented programming and backend development' }
  ];

  return (
    <section id="skills" className="skills">
      <h2 className="section-title">My Skills</h2>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <SkillCard key={index} skill={skill} />
        ))}
      </div>
    </section>
  );
}

function SkillCard({ skill }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="skill-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="skill-icon">{skill.icon}</div>
      <h3>{skill.name}</h3>
      <p>{skill.description}</p>
    </div>
  );
}

function Projects() {
  const projects = [
    {
      id: 1,
      name: 'E-Commerce Website',
      description: 'A fully functional e-commerce platform with product listing, shopping cart, and user authentication. Built with HTML, CSS, and Java backend.',
      tech: ['HTML', 'CSS', 'Java', 'Database'],
      emoji: '🛍️'
    },
    {
      id: 2,
      name: 'Task Management App',
      description: 'A responsive task management application that helps users organize tasks efficiently. Features include task creation, editing, deletion, and priority management.',
      tech: ['HTML', 'CSS', 'Java', 'REST API'],
      emoji: '✅'
    }
  ];

  return (
    <section id="projects" className="projects">
      <h2 className="section-title">My Projects</h2>
      <div className="projects-container">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="project-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="project-header">{project.emoji}</div>
      <div className="project-content">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-tech">
          {project.tech.map((tech, idx) => (
            <span key={idx} className="tech-tag">{tech}</span>
          ))}
        </div>
        <div className="project-links">
          <button className="project-link">View Project</button>
          <button className="project-link">GitHub</button>
        </div>
      </div>
    </div>
  );
}

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks ${formData.name}! Your message has been received.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact">
      <h2>Get in Touch</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            required 
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            required 
          />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea 
            id="message" 
            name="message" 
            value={formData.message}
            onChange={handleChange}
            placeholder="Your message"
            required
          ></textarea>
        </div>
        <button type="submit" className="submit-btn">Send Message</button>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="social-links">
        <a href="#" title="GitHub">🐙</a>
        <a href="#" title="LinkedIn">💼</a>
        <a href="#" title="Twitter">🐦</a>
        <a href="#" title="Email">📧</a>
      </div>
      <p>&copy; 2024 Agassh S | B.E AIML Student at K.S.Rangasamy College of Technology. All rights reserved.</p>
    </footer>
  );
}

ReactDOM.render(<App />, document.getElementById('root'));
