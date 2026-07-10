import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import "./WorkProcess.css";

const steps = [
  { title: "Requirement", sub: "Analysis" },
  { title: "Plan &", sub: "Design" },
  { title: "Develop", sub: "" },
  { title: "Test &", sub: "Debug" },
  { title: "Refine", sub: "" },
  { title: "Deploy", sub: "" },
];

const diamondVariant = {
  hidden: { opacity: 0, scale: 0.5, y: 30 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.15, ease: "easeOut" },
  }),
};

const arrowVariant = {
  hidden: { opacity: 0 },
  visible: (i) => ({
    opacity: 1,
    transition: { duration: 0.4, delay: i * 0.15 + 0.3 },
  }),
};

const WorkProcess = () => {
  return (
    <section className="work-process" id="process">
      <div className="wp-container">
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
          My <span>Work Process</span>
        </motion.h2>

        <motion.p
          className="section-sub"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          The step-by-step approach I follow to turn an idea into a working,
          reliable product.
        </motion.p>

        <div className="wp-row wp-row-top">
          {steps.slice(0, 3).map((step, i) => (
            <div className="wp-item" key={step.title}>
              <motion.div
                className="diamond"
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={diamondVariant}
              >
                <div className="diamond-inner">
                  <p>{step.title}</p>
                  {step.sub && <p>{step.sub}</p>}
                </div>
              </motion.div>
              {i < 2 && (
                <motion.div
                  className="wp-arrow down"
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={arrowVariant}
                >
                  <FaArrowRight />
                </motion.div>
              )}
            </div>
          ))}
        </div>

        <div className="wp-row wp-row-bottom">
          {steps.slice(3, 6).map((step, i) => (
            <div className="wp-item" key={step.title}>
              <motion.div
                className="diamond"
                custom={i + 3}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={diamondVariant}
              >
                <div className="diamond-inner">
                  <p>{step.title}</p>
                  {step.sub && <p>{step.sub}</p>}
                </div>
              </motion.div>
              {i < 2 && (
                <motion.div
                  className="wp-arrow up"
                  custom={i + 3}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={arrowVariant}
                >
                  <FaArrowRight />
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;