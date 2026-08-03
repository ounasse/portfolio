import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import API from "../../services/api";

import "./Certificates.css";

function Certificates() {

    const { t, i18n } = useTranslation();

    const isFR = i18n.language.startsWith("fr");

    const [certificates, setCertificates] = useState([]);

    useEffect(() => {

        getCertificates();

    }, []);

    const getCertificates = async () => {

        try {

            const res = await API.get("/certificates");

            setCertificates(res.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <section className="certificates">

            <h1>{t("certificates.title")}</h1>

            <div className="certificate-container">

                {

                    certificates.length === 0 ?

                        <p>{t("certificates.empty")}</p>

                        :

                        certificates.map((certificate) => (

                            <div
                                className="certificate-card"
                                key={certificate._id}
                            >

                                {

                                    certificate.image &&

                                    <img

                                        src={`${import.meta.env.VITE_API_URL}${certificate.image}`}

                                        alt={
                                            isFR
                                                ? certificate.titleFr
                                                : certificate.titleEn
                                        }

                                    />

                                }

                                <h2>

                                    {
                                        isFR
                                            ? certificate.titleFr
                                            : certificate.titleEn
                                    }

                                </h2>

                                <h3>

                                    {
                                        isFR
                                            ? certificate.organizationFr
                                            : certificate.organizationEn
                                    }

                                </h3>

                                <p>

                                    {

                                        new Date(certificate.issueDate).toLocaleDateString(

                                            isFR ? "fr-FR" : "en-US",

                                            {

                                                day: "2-digit",
                                                month: "long",
                                                year: "numeric"

                                            }

                                        )

                                    }

                                </p>

                                {

                                    certificate.pdf &&

                                    <a

                                        href={`${import.meta.env.VITE_API_URL}${certificate.pdf}`}

                                        target="_blank"

                                        rel="noreferrer"

                                    >

                                        {t("certificates.view")}

                                    </a>

                                }

                            </div>

                        ))

                }

            </div>

        </section>

    );

}

export default Certificates;