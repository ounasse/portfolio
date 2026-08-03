import { useEffect, useState } from "react";
import API from "../../services/api";
import { Link } from "react-router-dom";
import "./ManageProjects.css";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { useTranslation } from "react-i18next";


function ManageProjects() {


    const [projects,setProjects] = useState([]);

    const { t } = useTranslation();



    useEffect(()=>{

        getProjects();

    },[]);






    const getProjects = async()=>{


        try{


            const res = await API.get("/projects");


            setProjects(res.data);



        }catch(error){

            console.log(error);

        }


    };








    const deleteProject = async(id)=>{


        const result = await Swal.fire({

            title:t("projects.delete"),

            text:t("projects.confirmDelete"),

            icon:"warning",

            showCancelButton:true,

            confirmButtonColor:"#d33",

            cancelButtonColor:"#3085d6",

            confirmButtonText:t("common.yes"),

            cancelButtonText:t("common.cancel")

        });



        if(!result.isConfirmed) return;



        try{


            await API.delete(`/projects/${id}`);



            toast.success(
                t("projects.deleted")
            );



            getProjects();



        }catch(error){


            console.log(error);



            if(error.response?.status === 401){

                localStorage.clear();

                window.location.href="/login";

                return;

            }



            toast.error(

                error.response?.data?.message ||

                t("common.error")

            );


        }


    };









    return(



        <div className="manage-projects">



            <h1>

                {t("projects.manage")}

            </h1>






            <Link

                to="/dashboard/add-project"

                className="add-btn"

            >

                ➕ {t("projects.add")}

            </Link>









            <div className="projects-container">





            {
            
            projects.length === 0 ?


            (

                <h3>

                    {t("projects.empty")}

                </h3>

            )

            :



            projects.map((project)=>(




                <div

                className="project-card"

                key={project._id}

                >







                {
                
                project.image &&


                <img


                src={

                `${import.meta.env.VITE_API_URL}${project.image}`

                }


                alt={project.title}

                className="project-image"


                />

                }








                <h2>

                    {project.title}

                </h2>








                {
                
                project.createdAt &&


                <p className="date">

                    📅

                    {

                    new Date(

                    project.createdAt

                    )

                    .toLocaleDateString("fr-FR")

                    }


                </p>

                }









                <p>

                    {project.description}

                </p>








                <div className="technologies">



                {

                project.technologies?.map(

                (tech,index)=>(


                    <span

                    key={index}

                    >

                    {tech}

                    </span>


                ))

                }


                </div>









                {

                project.video &&


                <video

                controls

                className="project-video"

                >


                    <source

                    src={

                    `${import.meta.env.VITE_API_URL}${project.video}`

                    }

                    type="video/mp4"

                    />


                </video>


                }









                <div className="files">





                {

                project.pdf &&


                <a


                href={

                `${import.meta.env.VITE_API_URL}${project.pdf}`

                }


                target="_blank"

                rel="noreferrer"

                >

                    📄 PDF

                </a>


                }









                {

                project.demo &&


                <a


                href={project.demo}


                target="_blank"

                rel="noreferrer"

                >

                    Demo

                </a>


                }



                </div>









                <div className="actions">





                <Link


                to={

                `/dashboard/edit-project/${project._id}`

                }


                className="edit-btn"


                >

                    ✏️ {t("projects.edit")}

                </Link>









                <button


                onClick={()=>deleteProject(project._id)}


                className="delete-btn"


                >

                    🗑 {t("projects.delete")}


                </button>







                </div>








                </div>





            ))



            }





            </div>






        </div>


    );


}


export default ManageProjects;