import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

import API from "../../services/api";

import "./ManageExperience.css";


function ManageExperience() {


    const { t, i18n } = useTranslation();


    // FR / EN support
    const isFR = i18n.language.startsWith("fr");



    const [experiences, setExperiences] = useState([]);




    useEffect(() => {

        getExperiences();

    }, []);







    // ================= GET EXPERIENCES =================

    const getExperiences = async () => {


        try {


            const res = await API.get(
                "/experiences"
            );


            setExperiences(
                res.data
            );



        } catch (error) {


            console.log(error);


            toast.error(
                t("common.error")
            );


        }


    };









    // ================= DELETE EXPERIENCE =================

    const deleteExperience = async (id) => {



        const result = await Swal.fire({


            title: t("experience.delete"),


            text: t("experience.confirmDelete"),


            icon: "warning",


            showCancelButton: true,


            confirmButtonColor: "#d33",


            cancelButtonColor: "#3085d6",


            confirmButtonText: t("common.yes"),


            cancelButtonText: t("common.cancel")


        });





        if (!result.isConfirmed) return;






        try {



            await API.delete(
                `/experiences/${id}`
            );



            toast.success(
                t("experience.deleted")
            );



            getExperiences();





        } catch(error) {



            console.log(error);



            toast.error(

                error.response?.data?.message ||

                t("common.error")

            );



        }


    };









    return (



        <div className="manage-experience">






            <div className="header">



                <h1>

                    {t("experience.manage")}

                </h1>







                <Link

                    to="/dashboard/experience/add"

                    className="add-btn"

                >

                    + {t("experience.add")}


                </Link>



            </div>









            {


            experiences.length === 0 ?


            (


                <p>

                    {t("experience.empty")}


                </p>


            )



            :




            experiences.map((exp)=>(




                <div

                    className="experience-card"

                    key={exp._id}

                >







                    <h2>


                    {


                        isFR


                        ?


                        exp.titleFr


                        :


                        exp.titleEn


                    }



                    </h2>









                    <h3>



                    {


                        isFR


                        ?


                        exp.companyFr


                        :


                        exp.companyEn


                    }



                    </h3>









                    {


                    exp.location &&



                    <p>

                        📍 {exp.location}


                    </p>



                    }









                    <p>


                        📅



                        {


                        new Date(exp.startDate)

                        .toLocaleDateString(


isFR ? "fr-FR" : "en-US",
    {
        day: "2-digit",
        month: "long",
        year: "numeric"
    }

                        


                        )



                        }





                        {" - "}






                        {


                        exp.current



                        ?



                        t("experience.present")



                        :



                        exp.endDate &&



                        new Date(exp.endDate)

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


                            to={`/dashboard/experience/edit/${exp._id}`}


                            className="edit-btn"



                        >


                            ✏️ {t("experience.edit")}


                        </Link>









                        <button



                            className="delete-btn"



                            onClick={() => deleteExperience(exp._id)}



                        >



                            🗑 {t("experience.delete")}




                        </button>







                    </div>








                </div>





            ))



            }







        </div>



    );


}



export default ManageExperience;