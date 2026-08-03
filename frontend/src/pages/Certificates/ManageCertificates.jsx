import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

import API from "../../services/api";

import "./ManageCertificates.css";

function ManageCertificates() {

    const { t, i18n } = useTranslation();

    const isFR = i18n.language === "fr";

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

    const deleteCertificate = async (id) => {

    const result = await Swal.fire({

        title: t("certificates.delete"),

        text: t("certificates.confirmDelete"),

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#d33",

        cancelButtonColor: "#3085d6",

        confirmButtonText: t("common.yes"),

        cancelButtonText: t("common.cancel")

    });

    if (!result.isConfirmed) return;

    try {

        await API.delete(`/certificates/${id}`);

        toast.success(t("certificates.deleted"));

        getCertificates();

    } catch (error) {

        console.log(error);

        toast.error(

            error.response?.data?.message ||

            t("common.error")

        );

    }

};
    return (

        <div className="manage-certificates">

            <h1>

                {t("certificates.manage")}

            </h1>

            <Link

                to="/dashboard/certificates/add"

                className="add-btn"

            >

                + {t("certificates.add")}

            </Link>

            {

                certificates.length === 0 ?

                    <h3>

                        {t("certificates.empty")}

                    </h3>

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

                                    width="180"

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

                                    new Date(certificate.issueDate)

                                    .toLocaleDateString(

  isFR ? "fr-FR" : "en-US",
    {
        day: "2-digit",
        month: "long",
        year: "numeric"
    }

                                    )

                                }

                            </p>

                            <div className="actions">

                                <Link

                                    to={`/dashboard/certificates/edit/${certificate._id}`}

                                    className="edit-btn"

                                >

                                    {t("certificates.edit")}

                                </Link>

                                <button

                                    className="delete-btn"

                                    onClick={() =>
                                        deleteCertificate(certificate._id)
                                    }

                                >

                                    {t("certificates.delete")}

                                </button>

                            </div>

                        </div>

                    ))

            }

        </div>

    );

}

export default ManageCertificates;