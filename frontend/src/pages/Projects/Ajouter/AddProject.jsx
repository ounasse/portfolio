import { useState } from "react";
import API from "../../../api/axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./AddProject.css";

function AddProject() {

    const navigate = useNavigate();
    const { t, i18n } = useTranslation();

    const isFR = i18n.language === "fr";

    const [form, setForm] = useState({

        titleFr: "",
        titleEn: "",

        descriptionFr: "",
        descriptionEn: "",

        technologies: "",

        github: "",

        demo: ""

    });

    // Image principale
    const [image, setImage] = useState(null);

    // Galerie
    const [images, setImages] = useState([]);

    // Vidéo
    const [video, setVideo] = useState(null);

    // PDF
    const [pdf, setPdf] = useState(null);

    // Preview image principale
    const [preview, setPreview] = useState("");

    // Preview galerie
    const [galleryPreview, setGalleryPreview] = useState([]);

    
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    // ================= IMAGE PRINCIPALE =================

    const handleImage = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        setImage(file);

        setPreview(URL.createObjectURL(file));

    };

    // ================= GALERIE =================

    const handleGallery = (e) => {

        const files = Array.from(e.target.files);

        setImages(files);

        const previews = files.map(file =>
            URL.createObjectURL(file)
        );

        setGalleryPreview(previews);

    };

    // ================= SUBMIT =================

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const data = new FormData();

            Object.keys(form).forEach(key => {

                data.append(key, form[key]);

            });

            if (image) {

                data.append("image", image);

            }

            // Galerie
            images.forEach(file => {

                data.append("images", file);

            });

            if (video) {

                data.append("video", video);

            }

            if (pdf) {

                data.append("pdf", pdf);

            }
                        await API.post(

                "/projects",

                data,

                {

                    headers: {

                        "Content-Type": "multipart/form-data"

                    }

                }

            );

            toast.success(

                t("projects.added")

            );

            navigate(

                "/dashboard/projects"

            );

        } catch (error) {

            console.log(error);

            toast.error(

                error.response?.data?.message ||

                t("common.error")

            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="add-project">

            <h1>{t("projects.add")}</h1>

            <form onSubmit={handleSubmit}>

                <h2>{t("projects.french")}</h2>

                <input
                    name="titleFr"
                    type="text"
                    placeholder={t("projects.titleFr")}
                    value={form.titleFr}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="descriptionFr"
                    placeholder={t("projects.descriptionFr")}
                    value={form.descriptionFr}
                    onChange={handleChange}
                />

                <h2>{t("projects.english")}</h2>

                <input
                    name="titleEn"
                    type="text"
                    placeholder={t("projects.titleEn")}
                    value={form.titleEn}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="descriptionEn"
                    placeholder={t("projects.descriptionEn")}
                    value={form.descriptionEn}
                    onChange={handleChange}
                />

                <input
                    name="technologies"
                    type="text"
                    placeholder="Technologies"
                    value={form.technologies}
                    onChange={handleChange}
                />


                <input
                    name="demo"
                    type="url"
                    placeholder={t("projects.demo")}
                    value={form.demo}
                    onChange={handleChange}
                />

                {/* IMAGE PRINCIPALE */}

                <label>{t("projects.mainImage")}</label>

                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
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

                {/* GALERIE */}

                <label>{t("projects.gallery")}</label>

                <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleGallery}
                />

                <div className="gallery-preview">

                    {

                        galleryPreview.map((img, index) => (

                            <img
                                key={index}
                                src={img}
                                alt={`preview-${index}`}
                                className="preview gallery"
                            />

                        ))

                    }

                </div>

                {/* VIDEO */}

                <label>{t("projects.video")}</label>

                <input
                    type="file"
                    accept="video/*"
                    onChange={(e) =>
                        setVideo(e.target.files[0])
                    }
                />

                {/* PDF */}

                <label>{t("projects.pdf")}</label>

                <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) =>
                        setPdf(e.target.files[0])
                    }
                />

                <button
                    disabled={loading}
                    type="submit"
                >

                    {

                        loading

                            ? "Ajout..."

                            : t("common.save")

                    }

                </button>

            </form>

        </div>

    );

}

export default AddProject;