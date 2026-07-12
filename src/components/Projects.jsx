import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import "./Projects.css";

const projects = [
  {
    title: "Travel Landing Page",
    desc: "A modern, animated travel landing page built with AI-assisted rapid development — clean UI, smooth scroll effects, fully responsive.",
    live: "https://travel-landing-page-sigma-five.vercel.app/",
    github: "",
    tags: ["React", "CSS", "Vibe Coding"],
  },
];

const Projects = () => {
  return (
    <section className="projects" id="portfolio">
      <div className="projects-container">
        <motion.p
          className="section-tag"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          PORTFOLIO
        </motion.p>

        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          My <span>Completed Projects</span>
        </motion.h2>

        <motion.p
          className="section-sub"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Real work, not filler — every project here is something I actually
          built.
        </motion.p>

        <div className="projects-grid">
          {projects.map((proj, i) => (
            <motion.div
              className="project-card featured"
              key={proj.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
            >
              <div className="project-thumb">
                <iframe
                  src={proj.live}
                  title={proj.title}
                  loading="lazy"
                ></iframe>
                <div className="project-overlay">
                  <a href={proj.live} target="_blank" rel="noreferrer" className="overlay-btn">
                    <FaExternalLinkAlt /> Live Preview
                  </a>
                </div>
              </div>

              <div className="project-info">
                <h3>{proj.title}</h3>
                <p>{proj.desc}</p>
                <div className="project-tags">
                  {proj.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={proj.live} target="_blank" rel="noreferrer">
                    <FaExternalLinkAlt /> Live Site
                  </a>
                  {proj.github && (
                    <a href={proj.github} target="_blank" rel="noreferrer">
                      <FaGithub /> Source Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {[1, 2].map((n) => (
            <motion.div
              className="project-card coming-soon"
              key={`soon-${n}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: (n + 1) * 0.15, ease: "easeOut" }}
            >
              <div className="soon-content">
                <span className="soon-icon">+</span>
                <p>More Projects Coming Soon</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;