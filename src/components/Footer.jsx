import { Link } from "react-scroll";
import { FaLinkedin, FaGithub, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaArrowUp } from "react-icons/fa";
import "./Footer.css";

const quickLinks = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Services", to: "services" },
    { name: "Projects", to: "portfolio" },
    { name: "Contact", to: "contact" },
];

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-glow"></div>

            <div className="footer-container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <img
                            src="https://cdn.dribbble.com/userupload/30672542/file/original-6e65f7856fbca2dae39879856c38000a.png"
                            alt="Habib logo"
                            className="footer-logo"
                        />
                        <p>
                            Aspiring Software Engineer building real solutions through
                            competitive programming and full-stack development.
                        </p>
                        <div className="footer-socials">
                            <a href="https://www.linkedin.com/in/habibprogrammerbd/" target="_blank" rel="noreferrer">
                                <FaLinkedin />
                            </a>
                            <a href="https://github.com/habibprogrammerbd" target="_blank" rel="noreferrer">
                                <FaGithub />
                            </a>
                            <a href="https://wa.me/8801740600196" target="_blank" rel="noreferrer">
                                <FaWhatsapp />
                            </a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            {quickLinks.map((link) => (
                                <li key={link.to}>
                                    <Link to={link.to} smooth={true} duration={600} offset={-70}>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h4>Get In Touch</h4>
                        <ul>
                            <li>
                                <FaEnvelope />
                                <a href="mailto:habibprogrammerbd@gmail.com">
                                    habibprogrammerbd@gmail.com
                                </a>
                            </li>
                            <li>
                                <FaWhatsapp />
                                <a href="https://wa.me/8801740600196" target="_blank" rel="noreferrer">
                                    +880 1740-600196
                                </a>
                            </li>
                            <li>
                                <FaMapMarkerAlt />
                                <span>Rangpur, Bangladesh</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-divider"></div>

                <div className="footer-bottom">
                    <p>© {year} Ahosan Habib. All Rights Reserved.</p>
                    <Link
                        to="home"
                        smooth={true}
                        duration={600}
                        className="scroll-top"
                    >
                        <FaArrowUp />
                    </Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;