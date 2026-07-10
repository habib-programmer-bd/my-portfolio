import { motion } from "framer-motion";
import { FaTrophy, FaBrain, FaServer, FaLaptopCode } from "react-icons/fa";
import "./Speciality.css";

const specialities = [
    {
        icon: <FaTrophy />,
        title: "Competitive Programming",
        desc: "Solving algorithmic challenges on Codeforces, LeetCode & Virtual Judge with strong problem-solving speed.",
    },
    {
        icon: <FaBrain />,
        title: "DSA & Problem Solving",
        desc: "Strong grip on Data Structures & Algorithms — building efficient, optimized, and logical solutions.",
    },
    {
        icon: <FaServer />,
        title: "Backend Development",
        desc: "Building robust server-side applications and REST APIs using Django and Python.",
    },
    {
        icon: <FaLaptopCode />,
        title: "Full-Stack Web Dev",
        desc: "Designing and developing complete web applications — from database to responsive front-end UI.",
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

const Speciality = () => {
    const particles = Array.from({ length: 18 });

    return (
        <section className="speciality" id="speciality">
            <div className="particles">
                {particles.map((_, i) => (
                    <span key={i} className={`particle p${(i % 6) + 1}`}></span>
                ))}
            </div>

            <div className="speciality-container">
                <motion.p
                    className="section-tag"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    SPECIALITY
                </motion.p>

                <motion.h2
                    className="section-heading"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    My <span>Specialities</span>
                </motion.h2>

                <motion.p
                    className="section-sub"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Areas where I bring the most value — sharpened through consistent
                    practice and real-world problem solving.
                </motion.p>

                <div className="speciality-grid">
                    {specialities.map((item, i) => (
                        <motion.div
                            className="speciality-card"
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

export default Speciality;