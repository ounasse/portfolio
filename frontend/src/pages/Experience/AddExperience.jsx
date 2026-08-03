import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import API from "../../services/api";

import toast from "react-hot-toast";

import "./AddExperience.css";



function AddExperience(){


    const navigate = useNavigate();

    const { t } = useTranslation();




    const [titleFr,setTitleFr] = useState("");
    const [titleEn,setTitleEn] = useState("");

    const [companyFr,setCompanyFr] = useState("");
    const [companyEn,setCompanyEn] = useState("");

    const [location,setLocation] = useState("");

    const [startDate,setStartDate] = useState("");
    const [endDate,setEndDate] = useState("");

    const [descriptionFr,setDescriptionFr] = useState("");
    const [descriptionEn,setDescriptionEn] = useState("");

    const [skills,setSkills] = useState("");

    const [current,setCurrent] = useState(false);








    // ================= ADD EXPERIENCE =================

    const saveExperience = async(e)=>{


        e.preventDefault();



        const data = {


            titleFr,

            titleEn,


            companyFr,

            companyEn,


            location,


            startDate,


            endDate: current ? null : endDate,


            current,



            descriptionFr,

            descriptionEn,



            skills:

                skills

                .split(",")

                .map(skill=>skill.trim())

                .filter(Boolean)


        };





        try{



            await API.post(

                "/experiences",

                data

            );





            toast.success(

                t("experience.added")

            );





            navigate(

                "/dashboard/experience"

            );





        }catch(error){


            console.log(error);



            toast.error(

                error.response?.data?.message ||

                t("common.error")

            );


        }


    };









    return(


        <div className="add-experience">



            <h1>

                {t("experience.add")}

            </h1>





            <form onSubmit={saveExperience}>


                <h2>
                    {t("experience.french")}
                </h2>





                <input

                    type="text"

                    placeholder={t("experience.position")}

                    value={titleFr}

                    onChange={
                        e=>setTitleFr(e.target.value)
                    }

                    required

                />





                <input

                    type="text"

                    placeholder={t("experience.company")}

                    value={companyFr}

                    onChange={
                        e=>setCompanyFr(e.target.value)
                    }

                    required

                />






                <textarea

                    placeholder={t("experience.description")}

                    value={descriptionFr}

                    onChange={
                        e=>setDescriptionFr(e.target.value)
                    }

                />









                <h2>
                    {t("experience.english")}
                </h2>






                <input

                    type="text"

                    placeholder={t("experience.position")}

                    value={titleEn}

                    onChange={
                        e=>setTitleEn(e.target.value)
                    }

                    required

                />






                <input

                    type="text"

                    placeholder={t("experience.company")}

                    value={companyEn}

                    onChange={
                        e=>setCompanyEn(e.target.value)
                    }

                    required

                />







                <textarea

                    placeholder={t("experience.description")}

                    value={descriptionEn}

                    onChange={
                        e=>setDescriptionEn(e.target.value)
                    }

                />









                <input

                    type="text"

                    placeholder={t("experience.location")}

                    value={location}

                    onChange={
                        e=>setLocation(e.target.value)
                    }

                />









                <label>

                    {t("experience.startDate")}

                </label>


                <input

                    type="date"

                    value={startDate}

                    onChange={
                        e=>setStartDate(e.target.value)
                    }

                    required

                />









                <label>

                    {t("experience.endDate")}

                </label>


                <input

                    type="date"

                    value={endDate}

                    disabled={current}

                    onChange={
                        e=>setEndDate(e.target.value)
                    }

                />









                <label className="checkbox">


                    <input

                        type="checkbox"

                        checked={current}

                        onChange={
                            e=>setCurrent(e.target.checked)
                        }

                    />


                    {t("experience.current")}



                </label>









                <input

                    type="text"

                    placeholder="Skills"

                    value={skills}

                    onChange={
                        e=>setSkills(e.target.value)
                    }

                />









                <button type="submit">

                    {t("common.save")}

                </button>





            </form>




        </div>


    );


}



export default AddExperience;