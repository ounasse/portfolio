import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import API from "../../services/api";

import "./Experience.css";


function Experience() {


    const { t, i18n } = useTranslation();


    const isFR = i18n.language === "fr";


    const [experiences, setExperiences] = useState([]);



    useEffect(() => {

        fetchExperiences();

    }, []);



    const fetchExperiences = async () => {

        try {

            const res = await API.get("/experiences");

            setExperiences(res.data);


        } catch (error) {

            console.log(error);

        }

    };




    return (

        <section className="experience">


            <h1>
                {t("experience.title")}
            </h1>




            <div className="timeline">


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
                    className="timeline-item"
                    key={exp._id}
                    >



                        <div className="circle"></div>




                        <div className="experience-card">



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







                            <p className="date">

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

                                    exp.endDate

                                    &&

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








                            <p>


                                {

                                    isFR

                                    ?

                                    exp.descriptionFr

                                    :

                                    exp.descriptionEn

                                }


                            </p>








                            {

                                exp.skills?.length > 0 &&


                                <div className="skills">


                                    {

                                        exp.skills.map(
                                            (skill,index)=>(

                                                <span key={index}>

                                                    {skill}

                                                </span>

                                            )
                                        )

                                    }


                                </div>

                            }



                        </div>



                    </div>


                ))

            }



            </div>



        </section>

    );

}


export default Experience;