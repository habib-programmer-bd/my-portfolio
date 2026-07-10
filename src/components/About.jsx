import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import "./About.css";

const stats = [
  { label: "Years of Coding", value: 1, suffix: "+" },
  { label: "Problems Solved", value: 100, suffix: "+" },
  { label: "Projects Built", value: 1, suffix: "+" },
  { label: "Coding Platforms", value: 5, suffix: "+" },
];

const Counter = ({ value, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = value / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} className="stat-number">
      {count}
      {suffix}
    </span>
  );
};

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <motion.p
          className="section-tag"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          ABOUT ME
        </motion.p>

        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Who <span>I Am</span>
        </motion.h2>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p>
              I'm <strong>Ahosan Habib</strong>, a Computer Science &
              Engineering (CSE) student, currently building my foundation in
              software development after completing SSC in 2024.
            </p>
            <p>
              For the past year, I've been deeply focused on{" "}
              <strong>competitive programming</strong> and{" "}
              <strong>Data Structures & Algorithms</strong>, solving problems
              across platforms like Codeforces, LeetCode, CodeChef, HackerRank
              and Virtual Judge to sharpen my logic and problem-solving speed.
            </p>
            <p>
              Alongside competitive programming, I'm exploring{" "}
              <strong>full-stack and backend development with Django</strong>,
              and recently built my first real project using an AI-assisted
              "vibe coding" workflow — turning ideas into working products
              faster while still understanding what's under the hood.
            </p>
            <p>
              I believe in consistent practice over shortcuts — every problem
              solved and every project built is a step toward becoming a
              stronger engineer.
            </p>
          </motion.div>

          <motion.div
            className="about-stats"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            {stats.map((stat) => (
              <div className="stat-box" key={stat.label}>
                <Counter value={stat.value} suffix={stat.suffix} />
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;