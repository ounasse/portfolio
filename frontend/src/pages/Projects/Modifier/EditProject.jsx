import { useEffect, useState } from "react";
import API from "../../../api/axios";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import "./EditProject.css";

function EditProject() {

    const { id } = useParams();

    const navigate = useNavigate();

    const { t, i18n } = useTranslation();

    const isFR = i18n.language.startsWith("fr");

    // ================= TEXT =================

    const [titleFr, setTitleFr] = useState("");
    const [titleEn, setTitleEn] = useState("");

    const [descriptionFr, setDescriptionFr] = useState("");
    const [descriptionEn, setDescriptionEn] = useState("");

    const [technologies, setTechnologies] = useState("");

    const [demo, setDemo] = useState("");

    // ================= FILES =================

    const [image, setImage] = useState(null);

    const [images, setImages] = useState([]);

    const [video, setVideo] = useState(null);

    const [pdf, setPdf] = useState(null);

    // ================= OLD FILES =================

    const [oldImage, setOldImage] = useState("");

    const [oldImages, setOldImages] = useState([]);

    const [oldVideo, setOldVideo] = useState("");

    const [oldPdf, setOldPdf] = useState("");

    // ================= PREVIEW =================

    const [preview, setPreview] = useState("");

    const [galleryPreview, setGalleryPreview] = useState([]);

    const [videoPreview, setVideoPreview] = useState("");

    useEffect(() => {

        getProject();

    }, [id]);

    // ================= GET PROJECT =================

    const getProject = async () => {

        try {

            const res = await API.get(`/projects/${id}`);

            const project = res.data;

            setTitleFr(project.titleFr || "");

            setTitleEn(project.titleEn || "");

            setDescriptionFr(project.descriptionFr || "");

            setDescriptionEn(project.descriptionEn || "");

            setTechnologies(

                project.technologies
                    ? project.technologies.join(", ")
                    : ""

            );

            setDemo(project.demo || "");

            setOldImage(project.image || "");

            setOldImages(project.images || []);

            setOldVideo(project.video || "");

            setOldPdf(project.pdf || "");

        } catch (error) {

            console.log(error);

            toast.error(t("projects.notFound"));

            navigate("/dashboard/projects");

        }

    };

    // ================= IMAGE PRINCIPALE =================

    const handleImage = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        setImage(file);

        setPreview(

            URL.createObjectURL(file)

        );

    };

    // ================= GALLERY =================

    const handleGallery = (e) => {

        const files = Array.from(e.target.files);

        setImages(files);

        setGalleryPreview(

            files.map(file => URL.createObjectURL(file))

        );

    };

    // ================= VIDEO =================

    const handleVideo = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        setVideo(file);

        setVideoPreview(

            URL.createObjectURL(file)

        );

    };

    // ================= PDF =================

    const handlePdf = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        setPdf(file);

    };
        // ================= UPDATE PROJECT =================

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const data = new FormData();

            // TEXT

            data.append("titleFr", titleFr);

            data.append("titleEn", titleEn);

            data.append("descriptionFr", descriptionFr);

            data.append("descriptionEn", descriptionEn);

            data.append("technologies", technologies);

            data.append("demo", demo);

            // IMAGE PRINCIPALE

            if (image) {

                data.append("image", image);

            }

            // GALERIE

            images.forEach((file) => {

                data.append("images", file);

            });

            // VIDEO

            if (video) {

                data.append("video", video);

            }

            // PDF

            if (pdf) {

                data.append("pdf", pdf);

            }

            await API.put(

                `/projects/${id}`,

                data,

                {

                    headers: {

                        "Content-Type": "multipart/form-data"

                    }

                }

            );

            toast.success(

                t("projects.updated")

            );

            navigate("/dashboard/projects");

        } catch (error) {

            console.log(error);

            toast.error(

                error.response?.data?.message ||

                t("common.error")

            );

        }

    };
        return (

        <div className="edit-project">

            <h1>{t("projects.edit")}</h1>

            <form onSubmit={handleSubmit}>
                {isFR ? (

    <>
        <h2>{t("projects.french")}</h2>

        <input
            type="text"
            placeholder={t("projects.titleFr")}
            value={titleFr}
            onChange={(e) => setTitleFr(e.target.value)}
            required
        />

        <textarea
            rows="5"
            placeholder={t("projects.descriptionFr")}
            value={descriptionFr}
            onChange={(e) => setDescriptionFr(e.target.value)}
        />
    </>

) : (

    <>
        <h2>{t("projects.english")}</h2>

        <input
            type="text"
            placeholder={t("projects.titleEn")}
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            required
        />

        <textarea
            rows="5"
            placeholder={t("projects.descriptionEn")}
            value={descriptionEn}
            onChange={(e) => setDescriptionEn(e.target.value)}
        />
    </>

)}

                {/* <h2>{t("projects.french")}</h2>

                <input
                    type="text"
                    placeholder={t("projects.titleFr")}
                    value={titleFr}
                    onChange={(e) => setTitleFr(e.target.value)}
                    required
                />

                <textarea
                    rows="5"
                    placeholder={t("projects.descriptionFr")}
                    value={descriptionFr}
                    onChange={(e) => setDescriptionFr(e.target.value)}
                />

                <h2>{t("projects.english")}</h2>

                <input
                    type="text"
                    placeholder={t("projects.titleEn")}
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    required
                />

                <textarea
                    rows="5"
                    placeholder={t("projects.descriptionEn")}
                    value={descriptionEn}
                    onChange={(e) => setDescriptionEn(e.target.value)}
                /> */}

                <input
                    type="text"
                    placeholder={t("projects.technologies")}
                    value={technologies}
                    onChange={(e) => setTechnologies(e.target.value)}
                />

                <input
                    type="url"
                    placeholder={t("projects.demoLink")}
                    value={demo}
                    onChange={(e) => setDemo(e.target.value)}
                />

                {/* IMAGE PRINCIPALE */}

                <label>{t("projects.currentImage")}</label>

                {

                    oldImage &&

                    <img
                        src={`${import.meta.env.VITE_API_URL}${oldImage}`}
                        alt="current"
                        className="preview"
                    />

                }

                {

                    preview &&

                    <img
                        src={preview}
                        alt="preview"
                        className="preview"
                    />

                }

                <label>{t("projects.newImage")}</label>

                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                />

                {/* GALERIE */}

                <label>{t("projects.currentGallery")}</label>


                <div className="gallery-preview">

                    {

                        oldImages.map((img, index) => (

                            <img
                                key={index}
                                src={`${import.meta.env.VITE_API_URL}${img}`}
                                alt={`gallery-${index}`}
                                className="preview"
                            />

                        ))

                    }

                </div>

                <label>{t("projects.newGallery")}</label>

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
                                className="preview"
                            />

                        ))

                    }

                </div>

                {/* VIDEO */}

                <label>{t("projects.currentVideo")}</label>

                {

                    oldVideo &&

                    <video
                        controls
                        className="preview-video"
                    >

                        <source
                            src={`${import.meta.env.VITE_API_URL}${oldVideo}`}
                            type="video/mp4"
                        />

                    </video>

                }

                {

                    videoPreview &&

                    <video
                        controls
                        className="preview-video"
                    >

                        <source
                            src={videoPreview}
                            type="video/mp4"
                        />

                    </video>

                }

                <label>{t("projects.newVideo")}</label>

                <input
                    type="file"
                    accept="video/*"
                    onChange={handleVideo}
                />

                {/* PDF */}

                <label>{t("projects.currentPdf")}</label>

                {

                    oldPdf &&

                    <div className="cv-links">

                        <a
                            href={`${import.meta.env.VITE_API_URL}${oldPdf}`}
                            target="_blank"
                            rel="noreferrer"
                            className="cv-btn secondary"
                        >

                            📄 {t("projects.openPdf")}

                        </a>

                    </div>

                }

                <label>{t("projects.newPdf")}</label>

                <input
                    type="file"
                    accept=".pdf"
                    onChange={handlePdf}
                />

                {

                    pdf &&

                    <p className="selected-file">

                        📄 {pdf.name}

                    </p>

                }

                <button type="submit">

                    {t("common.save")}

                </button>

            </form>

        </div>

    );
    }

export default EditProject;