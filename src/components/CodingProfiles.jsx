import { motion } from "framer-motion";
import { SiLeetcode, SiCodeforces, SiCodechef, SiHackerrank } from "react-icons/si";
import { FaGavel, FaCode } from "react-icons/fa";
import "./CodingProfiles.css";

const profiles = [
    {
        name: "LeetCode",
        icon: <SiLeetcode />,
        link: "https://leetcode.com/u/habibprogrammerbd/",
        color: "#FFA116",
    },
    {
        name: "Codeforces",
        icon: <SiCodeforces />,
        link: "https://codeforces.com/profile/Habib101",
        color: "#318CE7",
    },
    {
        name: "CodeChef",
        icon: <SiCodechef />,
        link: "https://www.codechef.com/users/ahosan_habib",
        color: "#8B4513",
    },
    {
        name: "HackerRank",
        icon: <SiHackerrank />,
        link: "https://www.hackerrank.com/profile/hab444189",
        color: "#00EA64",
    },
    {
        name: "Virtual Judge",
        icon: <FaGavel />,
        link: "https://vjudge.net/user/habib_101",
        color: "#7b5cff",
    },
    {
        name: "Naukri Code360",
        icon: <FaCode />,
        link: "https://www.naukri.com/code360/profile/1c71d85c-4ae7-4ef6-8dce-cbd4af208712",
        color: "#5B4FE9",
    },
];

const cardVariant = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.55, delay: i * 0.12, ease: "easeOut" },
    }),
};

const CodingProfiles = () => {
    return (
        <section className="coding-profiles" id="profiles">
            <div className="cp-glow"></div>

            <div className="cp-container">
                <motion.p
                    className="section-tag"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    PROOF OF WORK
                </motion.p>

                <motion.h2
                    className="section-heading"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    My <span>Coding Profiles</span>
                </motion.h2>

                <motion.p
                    className="section-sub"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Don't just take my word for it — check my problem-solving activity
                    across these platforms.
                </motion.p>

                <div className="cp-grid">
                    {profiles.map((p, i) => (
                        <motion.a
                            href={p.link}
                            target="_blank"
                            rel="noreferrer"
                            key={p.name}
                            className="cp-card"
                            custom={i}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            variants={cardVariant}
                            style={{ "--brand": p.color }}
                        >
                            <div className="cp-icon">{p.icon}</div>
                            <p className="cp-name">{p.name}</p>
                            <span className="cp-visit">View Profile →</span>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CodingProfiles;