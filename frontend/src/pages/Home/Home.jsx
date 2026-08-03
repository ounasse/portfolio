import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import API from "../../services/api";

import "./Home.css";

function Home() {

    const { t, i18n } = useTranslation();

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

    if (!home) {

        return (
            <h2 className="loading">
                {t("loading.text")}
            </h2>
        );

    }

    const isFR = i18n.language.startsWith("fr");

    // CV حسب اللغة المختارة
    const cvFile = isFR ? home.cvFr : home.cvEn;

    return (

        <section className="home">

            <div className="home-content">

                <div className="home-text">

                    <span className="hello">
                        {t("home.hello")}
                    </span>

                    <h1>
                        {home.firstName} {home.lastName}
                    </h1>

                    <h2>
                        {isFR
                            ? home.specialtyFr
                            : home.specialtyEn}
                    </h2>

                    <p>
                        {isFR
                            ? home.descriptionFr
                            : home.descriptionEn}
                    </p>

                    {cvFile && (

                        <div className="buttons">

                            <a
                                href={`${import.meta.env.VITE_API_URL}${cvFile}`}
                                target="_blank"
                                rel="noreferrer"
                                className="btn cv"
                            >
                                📄 {t("home.downloadCV")}
                            </a>

                        </div>

                    )}

                </div>

                <div className="home-image">

                    {home.image && (

                        <img
                            src={`${import.meta.env.VITE_API_URL}${home.image}`}
                            alt={t("home.profile")}
                        />

                    )}

                </div>

            </div>

        </section>

    );

}

export default Home;