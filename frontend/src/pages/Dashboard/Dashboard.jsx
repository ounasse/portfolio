import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import API from "../../services/api";

import "./Dashboard.css";

function Dashboard() {

    const { t, i18n } = useTranslation();
    const navigate = useNavigate();

    const isFR = i18n.language.startsWith("fr");

    const [stats, setStats] = useState({

        projects: 0,
        articles: 0,
        messages: 0,
        certificates: 0,
        experiences: 0

    });

    const [profile, setProfile] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");



    useEffect(() => {

        loadDashboard();

    }, []);




    const loadDashboard = async () => {

        try {

            const [statsRes, profileRes] = await Promise.all([

                API.get("/statistics"),
                API.get("/about")

            ]);

            setStats(statsRes.data);

            setProfile(profileRes.data);

        } catch (err) {

            console.log(err);

            setError(t("common.error"));

        } finally {

            setLoading(false);

        }

    };





    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");

        navigate("/login");

    };





    if (loading) {

        return <h2>{t("common.loading")}</h2>;

    }



    if (error) {

        return <h2>{error}</h2>;

    }






    return (

        <div className="dashboard">

            {/* HEADER */}

            <div className="dashboard-header">

                <div>

                    <h1>{t("dashboard.title")}</h1>

                    {profile && (

                        <>

                            <h2>{profile.fullName}</h2>

                            <p>

                                {
                                    isFR
                                        ? profile.titleFr || profile.diplomaFr
                                        : profile.titleEn || profile.diplomaEn
                                }

                            </p>

                        </>

                    )}

                </div>

                {/*

                <div className="dashboard-buttons">

                    <button
                        className="profile-btn"
                        onClick={() => navigate("/dashboard/profile")}
                    >
                        👤 {t("dashboard.profile")}
                    </button>

                    <button
                        className="logout-btn"
                        onClick={logout}
                    >
                        🚪 {t("dashboard.logout")}
                    </button>

                </div>

                */}

            </div>




            {/* STATISTICS */}

            <div className="stats-grid">

                <div className="stat-card">

                    <h2>💼</h2>

                    <h3>{t("dashboard.projects")}</h3>

                    <p>{stats.projects}</p>

                </div>



                <div className="stat-card">

                    <h2>📝</h2>

                    <h3>{t("dashboard.articles")}</h3>

                    <p>{stats.articles}</p>

                </div>



                <div className="stat-card">

                    <h2>📩</h2>

                    <h3>{t("dashboard.messages")}</h3>

                    <p>{stats.messages}</p>

                </div>



                <div className="stat-card">

                    <h2>🏆</h2>

                    <h3>{t("dashboard.certificates")}</h3>

                    <p>{stats.certificates}</p>

                </div>



                <div className="stat-card">

                    <h2>💻</h2>

                    <h3>{t("dashboard.experiences")}</h3>

                    <p>{stats.experiences}</p>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;