import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";

import API from "../../services/api";

import "./EditCertificate.css";

function AddCertificate() {

    const { t } = useTranslation();

    const navigate = useNavigate();

    const [titleFr, setTitleFr] = useState("");
    const [titleEn, setTitleEn] = useState("");

    const [organizationFr, setOrganizationFr] = useState("");
    const [organizationEn, setOrganizationEn] = useState("");

    const [issueDate, setIssueDate] = useState("");

    const [image, setImage] = useState(null);
    const [pdf, setPdf] = useState(null);

    const [preview, setPreview] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        const formData = new FormData();

        formData.append("titleFr", titleFr);
        formData.append("titleEn", titleEn);

        formData.append("organizationFr", organizationFr);
        formData.append("organizationEn", organizationEn);

        formData.append("issueDate", issueDate);

        if (image) {
            formData.append("image", image);
        }

        if (pdf) {
            formData.append("pdf", pdf);
        }

        try {

            await API.post(
                "/certificates",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            toast.success(t("certificates.added"));

            navigate("/dashboard/certificates");

        } catch (error) {

            console.log(error);

            toast.error(
                error.response?.data?.message ||
                t("common.error")
            );
        }

    };

    return (

        <div className="edit-certificate">

            <h1>{t("certificates.add")}</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder={t("certificates.titleFr")}
                    value={titleFr}
                    onChange={(e) => setTitleFr(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder={t("certificates.titleEn")}
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder={t("certificates.organizationFr")}
                    value={organizationFr}
                    onChange={(e) => setOrganizationFr(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder={t("certificates.organizationEn")}
                    value={organizationEn}
                    onChange={(e) => setOrganizationEn(e.target.value)}
                    required
                />

                <input
                    type="date"
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    required
                />

                <label>{t("certificates.image")}</label>

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {

                        setImage(e.target.files[0]);

                        if (e.target.files[0]) {

                            setPreview(
                                URL.createObjectURL(e.target.files[0])
                            );

                        }

                    }}
                />

                {
                    preview && (

                        <img
                            src={preview}
                            alt="preview"
                            className="preview"
                        />

                    )
                }

                <label>{t("certificates.pdf")}</label>

                <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => setPdf(e.target.files[0])}
                />

                <button type="submit">

                    {t("certificates.add")}

                </button>

            </form>

        </div>

    );

}

export default AddCertificate;