import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
    FaFacebook,
    FaInstagram,
    FaTwitter,
    FaLinkedin,
    FaEnvelope
} from "react-icons/fa";

import API from "../../services/api";

import "./Footer.css";

function Footer() {

    const { t, i18n } = useTranslation();

    const [home, setHome] = useState(null);
    const [about, setAbout] = useState(null);

    useEffect(() => {
        getHome();
        getAbout();
    }, []);

    const getHome = async () => {
        try {
            const res = await API.get("/home");
            setHome(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const getAbout = async () => {
        try {
            const res = await API.get("/about");
            setAbout(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <footer className="footer">

            <div className="footer-container">

                {/* BRAND */}

                <div className="footer-brand">

                    <h2>Portfolio</h2>

                    <p>
                        {i18n.language === "fr"
                            ? (home?.specialtyFr || "")
                            : (home?.specialtyEn || "")}
                    </p>

                    {about?.email && (
                        <a href={`mailto:${about.email}`}>
                            <FaEnvelope />
                            <span>{about.email}</span>
                        </a>
                    )}

                </div>

                {/* NAVIGATION */}

                <div className="footer-navigation">

                    <h3>{t("footer.navigation")}</h3>

                    <div className="footer-nav-links">

                        <Link to="/">{t("navbar.home")}</Link>
                        <Link to="/about">{t("navbar.about")}</Link>
                        <Link to="/projects">{t("navbar.projects")}</Link>
                        <Link to="/experience">{t("navbar.experience")}</Link>
                        <Link to="/certificates">{t("navbar.certificates")}</Link>
                        <Link to="/articles">{t("navbar.articles")}</Link>
                        <Link to="/contact">{t("navbar.contact")}</Link>

                    </div>

                </div>

                {/* SOCIAL */}

                <div className="footer-social">

                    <h3>{t("footer.follow")}</h3>

                    <div className="social-icons">

                        {about?.facebook && (
                            <a
                                href={about.facebook}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaFacebook />
                            </a>
                        )}

                        {about?.instagram && (
                            <a
                                href={about.instagram}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaInstagram />
                            </a>
                        )}

                        {about?.twitter && (
                            <a
                                href={about.twitter}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaTwitter />
                            </a>
                        )}

                        {about?.linkedin && (
                            <a
                                href={about.linkedin}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaLinkedin />
                            </a>
                        )}

                        {about?.email && (
                            <a href={`mailto:${about.email}`}>
                                <FaEnvelope />
                            </a>
                        )}

                    </div>

                </div>

            </div>

            <div className="copyright">
                © {new Date().getFullYear()} Portfolio - {t("footer.copyright")}

                <span className="creator">
                    {t("footer.createdBy")}
                </span>
            </div>

        </footer>
    );
}

export default Footer;