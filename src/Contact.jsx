import { motion } from "framer-motion";
import { FaEnvelope, FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin, FaGithub } from "react-icons/fa";
import "./Contact.css";

const contactMethods = [
  {
    icon: <FaEnvelope />,
    label: "Email",
    value: "habibprogrammerbd@gmail.com",
    link: "mailto:habibprogrammerbd@gmail.com",
  },
  {
    icon: <FaWhatsapp />,
    label: "WhatsApp",
    value: "+880 1740-600196",
    link: "https://wa.me/8801740600196",
  },
  {
    icon: <FaPhoneAlt />,
    label: "Call",
    value: "01740-600196",
    link: "tel:+8801740600196",
  },
  {
    icon: <FaMapMarkerAlt />,
    label: "Location",
    value: "Rangpur, Bangladesh",
    link: "",
  },
];

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-mesh"></div>
      <div className="contact-particles">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className={`c-particle cp${(i % 6) + 1}`}></span>
        ))}
      </div>

      <div className="contact-container">
        <motion.p
          className="section-tag"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          CONTACT
        </motion.p>

        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Let's Build Something <span>Great</span>
        </motion.h2>

        <motion.p
          className="section-sub"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Have a project in mind or just want to talk tech? Reach out
          directly — no forms, no waiting.
        </motion.p>

        <div className="contact-grid">
          {contactMethods.map((item, i) => {
            const Wrapper = item.link ? "a" : "div";
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
              >
                <Wrapper
                  href={item.link || undefined}
                  target={item.link ? "_blank" : undefined}
                  rel={item.link ? "noreferrer" : undefined}
                  className="contact-card"
                >
                  <div className="contact-icon">{item.icon}</div>
                  <p className="contact-label">{item.label}</p>
                  <p className="contact-value">{item.value}</p>
                </Wrapper>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="contact-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a href="mailto:habibprogrammerbd@gmail.com" className="cta-btn primary">
            <FaEnvelope /> Send an Email
          </a>
          <a href="https://wa.me/8801740600196" target="_blank" rel="noreferrer" className="cta-btn secondary">
            <FaWhatsapp /> Message on WhatsApp
          </a>
        </motion.div>

        <motion.div
          className="contact-socials"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a href="https://www.linkedin.com/in/habibprogrammerbd/" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://github.com/habibprogrammerbd" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;