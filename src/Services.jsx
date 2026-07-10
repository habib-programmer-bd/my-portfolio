import { motion } from "framer-motion";
import { FaCode, FaBug, FaPlug, FaTrophy, FaPaintBrush } from "react-icons/fa";
import "./Services.css";

const services = [
  {
    icon: <FaCode />,
    title: "Web Application Development",
    desc: "Building responsive, full-stack web applications from scratch — clean architecture, real functionality.",
  },
  {
    icon: <FaPlug />,
    title: "API Development",
    desc: "Designing and building REST APIs with Django, ready to power web or mobile applications.",
  },
  {
    icon: <FaBug />,
    title: "Bug Fixing & Code Review",
    desc: "Diagnosing issues, cleaning up messy code, and improving performance in existing projects.",
  },
  {
    icon: <FaTrophy />,
    title: "Competitive Programming Mentoring",
    desc: "Helping beginners build strong DSA foundations and problem-solving speed for contests & interviews.",
  },
  {
    icon: <FaPaintBrush />,
    title: "UI/UX to Code Conversion",
    desc: "Turning Figma designs and mockups into pixel-accurate, responsive, working front-end code.",
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: "easeOut" },
  }),
};

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="glow-orb orb1"></div>
      <div className="glow-orb orb2"></div>
      <div className="glow-orb orb3"></div>

      <div className="services-container">
        <motion.p
          className="section-tag"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          SERVICES
        </motion.p>

        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          What <span>I Offer</span>
        </motion.h2>

        <motion.p
          className="section-sub"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          From building applications to mentoring problem solvers — here's
          how I can help.
        </motion.p>

        <div className="services-grid">
          {services.map((item, i) => (
            <motion.div
              className="service-card"
              key={item.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariant}
            >
              <div className="card-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <div className="card-line"></div>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;