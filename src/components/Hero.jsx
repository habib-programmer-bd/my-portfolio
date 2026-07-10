import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import profileImg from "../assets/unnamed.jpg";
import "./Hero.css";

const roles = [
  "Software Engineer",
  "Competitive Programmer",
  "Back-End Developer",
  "Django Developer",
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <motion.div
          className="hero-text"
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="hero-greet">This is your developer</p>
          <h1>
            Ahosan <span>Habib</span>
          </h1>

          <div className="hero-title-slider">
            <AnimatePresence mode="wait">
              <motion.p
                key={roles[index]}
                className="hero-title"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                {roles[index]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="hero-desc">
            An aspiring Software Engineer and full-stack developer with a
            passion for competitive programming, data structures &
            algorithms, and building logical, real-world solutions through
            clean code.
          </p>

          <div className="hero-btns">
            <a href="#contact" className="btn-primary">
              Hire Me
            </a>
            <a href="#portfolio" className="btn-outline">
              View Projects →
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-img"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
        >
          <img src={profileImg} alt="Ahosan Habib" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;