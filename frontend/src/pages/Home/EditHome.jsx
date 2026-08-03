import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import API from "../../services/api";
import toast from "react-hot-toast";

import "./EditHome.css";

function EditHome() {

    const navigate = useNavigate();

    const { t } = useTranslation();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");

    const [specialtyFr, setSpecialtyFr] = useState("");
    const [specialtyEn, setSpecialtyEn] = useState("");

    const [descriptionFr, setDescriptionFr] = useState("");
    const [descriptionEn, setDescriptionEn] = useState("");

    const [image, setImage] = useState(null);
    const [cvFr, setCvFr] = useState(null);
    const [cvEn, setCvEn] = useState(null);

    const [preview, setPreview] = useState("");

    useEffect(() => {

        getHome();

    }, []);

    const getHome = async () => {

        try {

            const res = await API.get("/home");

            const data = res.data;

            setFirstName(data.firstName || "");
            setLastName(data.lastName || "");

            setSpecialtyFr(data.specialtyFr || "");
            setSpecialtyEn(data.specialtyEn || "");

            setDescriptionFr(data.descriptionFr || "");
            setDescriptionEn(data.descriptionEn || "");

            if (data.image) {

                setPreview(
                    `${import.meta.env.VITE_API_URL}${data.image}`
                );

            }

        } catch (error) {

            console.log(error);

        }

    };

    const handleImage = (e) => {

        const file = e.target.files[0];

        if (file) {

            setImage(file);

            setPreview(
                URL.createObjectURL(file)
            );

        }

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        const formData = new FormData();

        formData.append("firstName", firstName);
        formData.append("lastName", lastName);

        formData.append("specialtyFr", specialtyFr);
        formData.append("specialtyEn", specialtyEn);

        formData.append("descriptionFr", descriptionFr);
        formData.append("descriptionEn", descriptionEn);

        if (image) {

            formData.append("image", image);

        }

        if (cvFr) {
            formData.append("cvFr", cvFr);
        }

        if (cvEn) {
            formData.append("cvEn", cvEn);
        }

        try {

            await API.put(

                "/home",

                formData,

                {

                    headers: {

                        "Content-Type": "multipart/form-data"

                    }

                }

            );

            toast.success(
    "Informations ajoutées avec succès !",
    {
        duration:3000,
        position:"top-right"
    }
);

            navigate("/dashboard");

        } catch (error) {

            console.log(error);

            toast.error(
    "Une erreur est survenue !",
    {
        duration:3000,
        position:"top-right"
    }
);

        }

    };

    return (

        <div className="edit-home">

            <h1>{t("home.edit")}</h1>

            <form onSubmit={handleSubmit}>

                <h2>👤 Informations</h2>

                <input
                    type="text"
                    placeholder={t("home.firstName")}
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder={t("home.lastName")}
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                />

                <h2>Français</h2>

                <input
                    type="text"
                    placeholder={t("home.specialtyFr")}
                    value={specialtyFr}
                    onChange={(e) => setSpecialtyFr(e.target.value)}
                    required
                />

                <textarea
                    rows="5"
                    placeholder={t("home.descriptionFr")}
                    value={descriptionFr}
                    onChange={(e) => setDescriptionFr(e.target.value)}
                />
                                <h2>English</h2>

                <input
                    type="text"
                    placeholder={t("home.specialtyEn")}
                    value={specialtyEn}
                    onChange={(e) => setSpecialtyEn(e.target.value)}
                    required
                />

                <textarea
                    rows="5"
                    placeholder={t("home.descriptionEn")}
                    value={descriptionEn}
                    onChange={(e) => setDescriptionEn(e.target.value)}
                />

                <label>

                    {t("home.image")}

                </label>

                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                />

                {

                    preview &&

                    <img
                        src={preview}
                        className="preview"
                        alt="preview"
                    />

                }

                <label>
    {t("home.cvFr")}
</label>

<input
    type="file"
    accept=".pdf"
    onChange={(e) => setCvFr(e.target.files[0])}
/>

<label>
    {t("home.cvEn")}
</label>

<input
    type="file"
    accept=".pdf"
    onChange={(e) => setCvEn(e.target.files[0])}
/>

                <button type="submit">

                    {t("common.save")}

                </button>

            </form>

        </div>

    );

}

export default EditHome;