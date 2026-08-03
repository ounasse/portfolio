import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import API from "../../../api/axios";

import "./ProjectList.css";

function ProjectList() {

    const { t, i18n } = useTranslation();

    const isFR = i18n.language.startsWith("fr");

    const allLabel = t("projects.all");

    const [projects, setProjects] = useState([]);
    const [search, setSearch] = useState("");
    const [filterTech, setFilterTech] = useState(allLabel);

    useEffect(() => {
    getProjects();
}, [i18n.language]);

    useEffect(() => {
        setFilterTech(allLabel);
    }, [i18n.language]);

    const getProjects = async () => {

        try {

            const res = await API.get("/projects");

            setProjects(res.data);

        } catch (error) {

            console.log(error);

        }

    };

    const technologies = [

        allLabel,

        ...new Set(

            projects.flatMap(

                (project) => project.technologies || []

            )

        )

    ];

    const filteredProjects = projects.filter((project) => {

        const title = isFR
            ? project.titleFr
            : project.titleEn;

        const description = isFR
            ? project.descriptionFr
            : project.descriptionEn;

        const currentTitle = isFR
    ? project.titleFr || ""
    : project.titleEn || "";

const currentDescription = isFR
    ? project.descriptionFr || ""
    : project.descriptionEn || "";

const searchMatch = (
    currentTitle + " " + currentDescription
)
.toLowerCase()
.includes(search.toLowerCase());

        const techMatch =

            filterTech === allLabel ||

            project.technologies?.includes(filterTech);

        return searchMatch && techMatch;

    });

    return (

        <section className="projects-page">

            <h1 className="projects-title">

                {t("projects.title")}

            </h1>

            <div className="project-search">

                <input
                    type="text"
                    placeholder={t("projects.search")}
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                    }}
                />

            </div>

            <div className="filter-buttons">

                {

                    technologies.map((tech, index) => (

                        <button
                            key={index}
                            className={
                                filterTech === tech
                                    ? "filter-btn active"
                                    : "filter-btn"
                            }
                            onClick={() => setFilterTech(tech)}
                        >

                            {tech}

                        </button>

                    ))

                }

            </div>

            <div className="projects-grid">

                {
                    filteredProjects.length === 0 ? (

                        <h3 className="empty-projects">

                            {t("projects.empty")}

                        </h3>

                    ) : (                        filteredProjects.map((project) => {

                            const title = isFR
                                ? project.titleFr
                                : project.titleEn;

                            const description = isFR
                                ? project.descriptionFr
                                : project.descriptionEn;

                            return (

                                <div
                                    className="project-card"
                                    key={project._id}
                                >

                                    {

                                        project.image && (

                                            <img
                                                src={`${import.meta.env.VITE_API_URL}${project.image}`}
                                                alt={title}
                                                className="project-image"
                                            />

                                        )

                                    }

                                    <div className="project-content">

                                        <h2>{title}</h2>

                                        {

                                            project.createdAt && (

                                                <p className="date">

                                                    {

                                                        new Intl.DateTimeFormat(

                                                            isFR
                                                                ? "fr-FR"
                                                                : "en-US",

                                                            {

                                                                day: "2-digit",
                                                                month: "long",
                                                                year: "numeric"

                                                            }

                                                        ).format(

                                                            new Date(project.createdAt)

                                                        )

                                                    }

                                                </p>

                                            )

                                        }

                                        <p className="project-description">

                                            {description}

                                        </p>

                                        <div className="tech-list">

                                            {

                                                project.technologies?.map((tech, index) => (

                                                    <span
                                                        key={index}
                                                        className="tech"
                                                    >

                                                        {tech}

                                                    </span>

                                                ))

                                            }

                                        </div>

                                        <div className="buttons">

                                            <Link
                                                to={`/projects/${project._id}`}
                                                className="btn details"
                                            >

                                                {t("projects.details")}

                                            </Link>

                                            {

                                                project.demo && (

                                                    <a
                                                        href={project.demo}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="btn demo"
                                                    >

                                                        {t("projects.demo")}

                                                    </a>

                                                )

                                            }

                                            {

                                                project.github && (

                                                    <a
                                                        href={project.github}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="btn github"
                                                    >

                                                        💻 {t("projects.github")}

                                                    </a>

                                                )

                                            }

                                            {

                                                project.pdf && (

                                                    <a
                                                        href={`${import.meta.env.VITE_API_URL}${project.pdf}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="btn pdf"
                                                    >

                                                        {t("projects.pdf")}

                                                    </a>

                                                )

                                            }

                                                                               {

                                                project.video && (

                                                    <a
                                                        href={`${import.meta.env.VITE_API_URL}${project.video}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="btn video"
                                                    >

                                                        {t("projects.video")}

                                                    </a>

                                                )

                                            }

                                        </div>

                                    </div>

                                </div>

                            );

                        })

                    )

                }

            </div>

        </section>

    );

}
export default ProjectList;