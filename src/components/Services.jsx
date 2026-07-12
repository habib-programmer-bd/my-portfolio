import { motion } from "framer-motion";
import { FaLaptopCode, FaLayerGroup, FaBolt } from "react-icons/fa";
import "./Services.css";

const services = [
  {
    icon: <FaLaptopCode />,
    title: "Web Application Development",
    desc: "Building responsive, functional web applications using React.js with clean structure and modern UI.",
  },
  {
    icon: <FaLayerGroup />,
    title: "Landing Page & Portfolio Design",
    desc: "Designing and developing sleek, animated landing pages and portfolio websites that leave an impression.",
  },
  {
    icon: <FaBolt />,
    title: "AI-Assisted Rapid Development",
    desc: "Using AI-assisted 'vibe coding' workflows to turn ideas into working products faster, without sacrificing quality.",
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" },
  }),
};

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="mesh-bg"></div>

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
          Real skills, honestly presented — here's what I can genuinely build
          for you right now.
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