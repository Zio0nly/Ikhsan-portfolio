import { useState } from 'react'
import './App.css'
import { projects } from './data/portfolio'

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All")
  const [selectedProject, setSelectedProject] = useState(null)

  const filters = [
    "All",
    "Graphic Design",
    "Photography",
    "Videography",
    "Content Planning",
  ]

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        )

  return (
    <section className="projects" id="projects">
      <div className="section-heading">
        <p className="eyebrow">03 / SELECTED WORKS</p>
        <h2>MY CREATIVE<br /><span>PROJECTS.</span></h2>
        <p className="projects-intro">
          A collection of my selected works in design,
          photography, and videography.
        </p>
      </div>

      <div className="project-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`filter ${
              activeFilter === filter ? "active" : ""
            }`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {filteredProjects.map((project, index) => (
          <button
            className="project-card"
            key={project.id}
            onClick={() => setSelectedProject(project)}
          >
            <div className={`project-image ${project.type}`}>
              {project.image ? (              
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  onError={(event) => {
                    event.currentTarget.style.display = "none"
                  }}
                />
              ) : (
                <span>PROJECT PREVIEW</span>
              )}
              <span className="project-number">
                0{index + 1}
              </span>
            </div>

            <div className="project-card-info">
              <div>
                <p>{project.category} / {project.year}</p>
                <h3>{project.title}</h3>
              </div>
              <span className="project-arrow">↗</span>
            </div>
          </button>
        ))}
      </div>

      {selectedProject && (
        <div
          className="project-overlay"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-detail"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-detail"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              ×
            </button>

            <p className="eyebrow">
              {selectedProject.category} / {selectedProject.year}
            </p>

            <h2>{selectedProject.title}</h2>

            <p className="detail-role">
              ROLE: {selectedProject.role}
            </p>

            <p>
              {selectedProject.description}
            </p>

            <div className="detail-contribution">
              <span>PROJECT INFORMATION</span>
              <p>
                {selectedProject.contribution ||
                  selectedProject.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

function App() {
  return (
    <main className="portfolio">
      <nav className="navbar">
  <a href="#" className="logo">IKHSAN.</a>

  <div className="nav-links">
    <a href="#about">ABOUT</a>
    <a href="#expertise">EXPERTISE</a>
    <a href="#projects">WORKS</a>
    <a href="#experience">EXPERIENCE</a>
    <a href="#skills">SKILLS</a>
    <a href="#contact">CONTACT</a>
  </div>
</nav>

      <section className="hero"> 
        <p className="eyebrow">
          VISUAL COMMUNICATION DESIGN STUDENT
        </p>

        <h1>
          CREATING
          <br />
          WITH <span>INTENTION.</span>
        </h1>

        <p className="description">
          Hi, I'm Ikhsan. I create visual stories
          through design, photography, and videography.
        </p>

        <a href="#about" className="explore">
          EXPLORE MY WORLD ↗
        </a>
      </section>

<section className="about" id="about">

  <div className="section-heading">
    <p className="eyebrow">01 / ABOUT ME</p>
    <h2>A LITTLE BIT<br />ABOUT <span>MYSELF.</span></h2>
  </div>

  <div className="about-content">
    
  <div className="about-image">
    <img
      src="/images/profile.webp"
      alt="Portrait of Ikhsan Fajarianto"
    />
  </div>


    <div className="about-text">
      <h3>Hi, I'm Ikhsan Fajarianto.</h3>

      <p>
        A Visual Communication Design student at
        SMK PLUS BLM, currently exploring the world
        of visual storytelling through design,
        photography, and videography.
      </p>

      <p>
        I enjoy turning ideas into visual experiences,
        developing creative concepts, and working
        collaboratively to create meaningful work.
      </p>

      <div className="about-info">
        <div>
          <span>EDUCATION</span>
          <strong>SMK PLUS BLM</strong>
        </div>

        <div>
          <span>MAJOR</span>
          <strong>Visual Communication Design</strong>
        </div>

        <div>
          <span>STATUS</span>
          <strong>Grade 12 Student</strong>
        </div>
      </div>

    </div>
  </div>

</section>

<section className="expertise" id="expertise">

  <div className="section-heading">
    <p className="eyebrow">02 / WHAT I DO</p>
    <h2>MY CREATIVE<br /><span>EXPERTISE.</span></h2>
  </div>

  <div className="expertise-grid">

    <article className="expertise-card">
      <span className="card-number">01</span>
      <h3>Graphic Design</h3>
      <p>
        Creating visual communication through
        composition, typography, and creative concepts.
      </p>
      <span className="card-tags">
        POSTER · LAYOUT · VISUAL DESIGN
      </span>
    </article>

    <article className="expertise-card">
      <span className="card-number">02</span>
      <h3>Photography</h3>
      <p>
        Capturing meaningful moments through
        composition, lighting, and visual storytelling.
      </p>
      <span className="card-tags">
        DOCUMENTATION · COMPOSITION · EDITING
      </span>
    </article>

    <article className="expertise-card">
      <span className="card-number">03</span>
      <h3>Videography</h3>
      <p>
        Developing visual stories through camera work,
        cinematic planning, and video editing.
      </p>
      <span className="card-tags">
        FILM · VIDEO · POST PRODUCTION
      </span>
    </article>

  </div>

</section>


<Projects />

<section className="experience" id="experience">
  <div className="section-heading">
    <p className="eyebrow">04 / MY BACKGROUND</p>
    <h2>EXPERIENCE &<br /><span>EDUCATION.</span></h2>
  </div>

  <div className="experience-grid">

    <article className="experience-card">
      <span className="card-number">01 / ORGANIZATION</span>
      <h3>OSIS — PDD Division</h3>
      <p>
        Served as a division leader in the student council's
        Publication, Documentation, and Design team.
      </p>
      <span className="experience-meta">
        LEADERSHIP · MEDIA · DOCUMENTATION
      </span>
    </article>

    <article className="experience-card">
      <span className="card-number">02 / EDUCATION</span>
      <h3>SMK PLUS BLM</h3>
      <p>
        Visual Communication Design student, focusing on
        graphic design, photography, and videography.
      </p>
      <span className="experience-meta">
        VISUAL COMMUNICATION DESIGN · 2025–2027
      </span>
    </article>

    <article className="experience-card">
      <span className="card-number">03 / ACHIEVEMENT</span>
      <h3>Academic Performance</h3>
      <p>
        Academic average: 90.08 / 100.
        Ranked 1st in most semesters.
      </p>
      <span className="experience-meta">
        ACADEMIC ACHIEVEMENT
      </span>
    </article>

  </div>
</section>

<section className="skills" id="skills">
  <div className="section-heading">
    <p className="eyebrow">05 / CAPABILITIES</p>
    <h2>SKILLS &<br /><span>TOOLS.</span></h2>
    <p className="projects-intro">
      The creative skills and tools I use to turn ideas
      into visual experiences.
    </p>
  </div>

  <div className="skills-layout">

    <div className="skills-column">
      <p className="card-number">01 / CREATIVE SKILLS</p>

      <div className="skill-item">
        <h3>Graphic Design</h3>
        <p>Visual composition · Typography · Layout</p>
      </div>

      <div className="skill-item">
        <h3>Photography</h3>
        <p>Visual storytelling · Composition · Editing</p>
      </div>

      <div className="skill-item">
        <h3>Videography</h3>
        <p>Cinematography · Camera operation · Editing</p>
      </div>

      <div className="skill-item">
        <h3>Content Planning</h3>
        <p>Creative concepts · Short-form content</p>
      </div>
    </div>

    <div className="tools-column">
      <p className="card-number">02 / SOFTWARE & TOOLS</p>

      <div className="tools-grid">
        <div className="tool-card">
          <span>Ps</span>
          <p>Photoshop</p>
        </div>

        <div className="tool-card">
          <span>Ai</span>
          <p>Illustrator</p>
        </div>

        <div className="tool-card">
          <span>Ss</span>
          <p>Snapseed</p>
        </div>

        <div className="tool-card">
          <span>Ca</span>
          <p>Canva</p>
        </div>

        <div className="tool-card">
          <span>Cp</span>
          <p>CapCut</p>
        </div>
      </div>
    </div>

  </div>
</section>

<section className="contact" id="contact">
  <p className="eyebrow">06 / LET'S CONNECT</p>

  <h2>
    HAVE A PROJECT<br />
    <span>IN MIND?</span>
  </h2>

  <p className="contact-description">
    I'm currently open to internship opportunities,
    creative collaborations, and new experiences.
    Let's create something meaningful together.
  </p>

  <a
    href="mailto:ikhsanfajarianto5@gmail.com"
    className="contact-button"
  >
    GET IN TOUCH <span>↗</span>
  </a>

</section>

<footer>
  <span>BASED IN INDONESIA</span>
  <span>DESIGN · PHOTO · VIDEO</span>
</footer>

    </main>
  )
}

export default App