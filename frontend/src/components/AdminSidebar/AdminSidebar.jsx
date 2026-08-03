import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { FaBars } from "react-icons/fa";

import API from "../../services/api";

import "./AdminSidebar.css";

function AdminSidebar() {

    const { t } = useTranslation();

    const [open, setOpen] = useState(true);

    const [home, setHome] = useState(null);

    useEffect(() => {
        getHome();
    }, []);

    const getHome = async () => {
        try {
            const res = await API.get("/home");
            setHome(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (

        <>

            {/* زر التحكم */}
            <button
                className={`sidebar-toggle ${open ? "open" : ""}`}
                onClick={() => setOpen(!open)}
            >
                <FaBars />
            </button>

            <aside className={`admin-sidebar ${open ? "active" : "collapsed"}`}>

                <div className="admin-profile">

                    <img
                        src={
                            home?.image
                                ? `http://localhost:5000${home.image}`
                                : "/default-avatar.png"
                        }
                        alt="Admin"
                        className="admin-avatar"
                    />

                    <h3>
                        {home
                            ? `${home.firstName} ${home.lastName}`
                            : "Administrator"}
                    </h3>

                    <p>{t("dashboard.admin")}</p>

                </div>

                <nav className="admin-menu">

                    <Link to="/dashboard">
                        {t("dashboard.title")}
                    </Link>

                    <Link to="/dashboard/home">
                        {t("navbar.home")}
                    </Link>

                    <Link to="/dashboard/about">
                        {t("navbar.about")}
                    </Link>

                    <Link to="/dashboard/projects">
                        {t("navbar.projects")}
                    </Link>

                    <Link to="/dashboard/experience">
                        {t("navbar.experience")}
                    </Link>

                    <Link to="/dashboard/certificates">
                        {t("navbar.certificates")}
                    </Link>

                    <Link to="/dashboard/articles">
                        {t("navbar.articles")}
                    </Link>

                    <Link to="/dashboard/messages">
                        {t("dashboard.manageMessages")}
                    </Link>

                    <Link to="/dashboard/settings">
                        {t("dashboard.settings")}
                    </Link>

                </nav>

            </aside>

        </>

    );

}

export default AdminSidebar;