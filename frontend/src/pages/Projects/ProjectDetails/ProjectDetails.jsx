import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import API from "../../../api/axios";

import {
    FaArrowLeft,
    FaChevronLeft,
    FaChevronRight,
    FaExternalLinkAlt,
    FaFilePdf,
    FaGithub
} from "react-icons/fa";

import "./ProjectDetails.css";

function ProjectDetails() {

    const { id } = useParams();

    const { t, i18n } = useTranslation();

    const isFR = i18n.language.startsWith("fr");

    // ================= PROJECT =================

    const [project, setProject] = useState(null);

    const [loading, setLoading] = useState(true);

    // ================= GALLERY =================

    // const [gallery, setGallery] = useState([]);

    // const [currentImage, setCurrentImage] = useState("");
const [mainImage, setMainImage] = useState("");

const [gallery, setGallery] = useState([]);

const [currentImage, setCurrentImage] = useState("");
const [lightboxImage, setLightboxImage] = useState("");
// ================= PAGINATION =================

    const [galleryIndex, setGalleryIndex] = useState(0);

    // ================= LIGHTBOX =================

    const [showImage, setShowImage] = useState(false);

    // ================= RELATED PROJECTS =================

    const [relatedProjects, setRelatedProjects] = useState([]);

    // ================= USE EFFECT =================

    useEffect(() => {

        getProject();

    }, [id]);

    // ================= GET PROJECT =================

    const getProject = async () => {

        try {

            setLoading(true);

            const res = await API.get(`/projects/${id}`);

            const data = res.data;

            setProject(data);

            // ================= GALLERY =================

setMainImage(data.image);


if(data.images?.length > 0){

    setGallery(data.images);


    setCurrentImage(data.images[0]);

}
                        // ================= RELATED PROJECTS =================

            const allProjects = await API.get("/projects");

            const related = allProjects.data
                .filter((item) => item._id !== id)
                .slice(0, 3);

            setRelatedProjects(related);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    // ================= PREVIOUS IMAGE =================

    // const previousImage = () => {

    //     if (!gallery.length) return;

    //     const index = gallery.indexOf(currentImage);

    //     setCurrentImage(

    //         index <= 0

    //             ? gallery[gallery.length - 1]

    //             : gallery[index - 1]

    //     );

    // };

    // // ================= NEXT IMAGE =================

    // const nextImage = () => {

    //     if (!gallery.length) return;

    //     const index = gallery.indexOf(currentImage);

    //     setCurrentImage(

    //         index === gallery.length - 1

    //             ? gallery[0]

    //             : gallery[index + 1]

    //     );

    // };

    // ================= PAGINATION =================
const nextGallery = () => {

    if(gallery.length === 0) return;

    setGalleryIndex(
        galleryIndex === gallery.length - 1
        ? 0
        : galleryIndex + 1
    );

};


const previousGallery = () => {

    if(gallery.length === 0) return;

    setGalleryIndex(
        galleryIndex === 0
        ? gallery.length - 1
        : galleryIndex - 1
    );

};


    // ================= CURRENT LANGUAGE =================

    const title = project

        ? (isFR ? project.titleFr : project.titleEn)

        : "";

    const description = project

        ? (isFR ? project.descriptionFr : project.descriptionEn)

        : "";

    // ================= LOADING =================

    if (loading) {

        return <h2>{t("loading.text")}</h2>;

    }

    // ================= NOT FOUND =================

    if (!project) {

        return <h2>{t("projects.notFound")}</h2>;

    }

    return (

<section className="project-details">


{/* ================= HEADER ================= */}

<div className="project-header">

<Link
to="/projects"
className="back-btn"
>

<FaArrowLeft />

{t("projects.back")}

</Link>


<h1>

{
isFR
?
project.titleFr
:
project.titleEn
}

</h1>


</div>



{/* ================= MAIN IMAGE ================= */}

{
mainImage && (

<div className="project-slider">

<img

src={`${import.meta.env.VITE_API_URL}${mainImage}`}

alt="project"

className="main-image"

onClick={() => {
    setLightboxImage(mainImage);
    setShowImage(true);
}}

/>

</div>

)
}




{/* ================= DESCRIPTION ================= */}


<div className="project-description">


<p>

{
isFR
?
project.descriptionFr
:
project.descriptionEn
}

</p>


</div>





{/* ================= TECHNOLOGIES ================= */}


{
project.technologies?.length > 0 && (

<div className="technologies">


{

project.technologies.map((tech,index)=>(

<span
key={index}
className="tech"
>

{tech}

</span>

))

}


</div>

)

}







{/* ================= GALLERY ================= */}


{/* ================= GALLERY SLIDER ================= */}


{
gallery.length > 0 && (

<div className="gallery-section">


<h2>

{t("projects.gallery")}

</h2>



<div className="gallery-slider">



<button

className="gallery-arrow left"

onClick={previousGallery}

>

<FaChevronLeft/>

</button>




<div className="gallery-image-box">


<img

src={`${import.meta.env.VITE_API_URL}${gallery[galleryIndex]}`}

alt="gallery"

className="gallery-slider-image"

onClick={()=>{

setLightboxImage(gallery[galleryIndex]);

setShowImage(true);

}}

/>


</div>





<button

className="gallery-arrow right"

onClick={nextGallery}

>

<FaChevronRight/>

</button>



</div>





<div className="gallery-counter">


{galleryIndex + 1}

/

{gallery.length}


</div>



</div>

)

}







{/* ================= VIDEO ================= */}


{

project.video && (

<div className="project-video">


<h2>

{t("projects.video")}

</h2>


<video

controls

className="video-player"

>

<source

src={`${import.meta.env.VITE_API_URL}${project.video}`}

type="video/mp4"

/>


</video>


</div>


)

}







{/* ================= PDF ================= */}










{/* ================= LINKS ================= */}



{/* ================= ACTIONS ================= */}

<div className="project-actions">

    {project.pdf && (

        <a
            href={`${import.meta.env.VITE_API_URL}${project.pdf}`}
            target="_blank"
            rel="noreferrer"
            className="pdf-btn"
        >

            <FaFilePdf />

            {t("projects.openPdf")}

        </a>

    )}

    {project.demo && (

        <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="demo-btn"
        >

            <FaExternalLinkAlt />

            {t("projects.demo")}

        </a>

    )}

    {project.github && (

        <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="github-btn"
        >

            <FaGithub />

            {t("projects.github")}

        </a>

    )}

</div>






{/* ================= LIGHTBOX ================= */}



{

showImage && (

<div

className="lightbox"

onClick={()=>setShowImage(false)}

>


<img
    src={`${import.meta.env.VITE_API_URL}${lightboxImage}`}
    alt="fullscreen"
/>


</div>


)

}







{/* ================= RELATED ================= */}



{

relatedProjects.length>0 && (


<div className="related-projects">


<h2>

{t("projects.related")}

</h2>



<div className="related-grid">


{

relatedProjects.map(item=>(


<Link

key={item._id}

to={`/projects/${item._id}`}

className="related-card"

>


{

item.image && (

<img

src={`${import.meta.env.VITE_API_URL}${item.image}`}

alt="related"

/>

)

}



<div className="related-content">


<h3>

{

isFR

?

item.titleFr

:

item.titleEn

}


</h3>



<p>

{

isFR

?

item.descriptionFr?.substring(0,90)

:

item.descriptionEn?.substring(0,90)

}

...

</p>


</div>



</Link>



))


}



</div>


</div>


)

}



</section>


);

}

export default ProjectDetails;