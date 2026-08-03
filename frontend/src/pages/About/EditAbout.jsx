import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import API from "../../services/api";

import toast from "react-hot-toast";

import "./EditAbout.css";


function EditAbout(){

    const navigate = useNavigate();

    const { t } = useTranslation();


    // Informations

    const [email,setEmail] = useState("");
    const [phone,setPhone] = useState("");
    const [address,setAddress] = useState("");
    const [languages,setLanguages] = useState("");


    // Social

    const [facebook,setFacebook] = useState("");
    const [instagram,setInstagram] = useState("");
    const [twitter,setTwitter] = useState("");
    const [linkedin,setLinkedin] = useState("");


    // Français

    const [descriptionFr,setDescriptionFr] = useState("");
    const [diplomaFr,setDiplomaFr] = useState("");


    // English

    const [descriptionEn,setDescriptionEn] = useState("");
    const [diplomaEn,setDiplomaEn] = useState("");



    useEffect(()=>{

        getAbout();

    },[]);




    const getAbout = async()=>{

        try{

            const res = await API.get("/about");

            const data = res.data;


            setEmail(data.email || "");

            setPhone(data.phone || "");

            setAddress(data.address || "");

            setLanguages(data.languages || "");



            // Social

            setFacebook(data.facebook || "");

            setInstagram(data.instagram || "");

            setTwitter(data.twitter || "");

            setLinkedin(data.linkedin || "");



            // FR

            setDiplomaFr(data.diplomaFr || "");

            setDescriptionFr(data.descriptionFr || "");



            // EN

            setDiplomaEn(data.diplomaEn || "");

            setDescriptionEn(data.descriptionEn || "");



        }
        catch(error){

            console.log(error);

        }

    };





    const handleSubmit = async(e)=>{

        e.preventDefault();



        const data = {

            email,

            phone,

            address,

            languages,


            facebook,

            instagram,

            twitter,

            linkedin,


            diplomaFr,

            diplomaEn,


            descriptionFr,

            descriptionEn

        };



        try{


            await API.put(

                "/about",

                data

            );


            toast.success(

                t("about.updated")

            );


            navigate("/dashboard");


        }
        catch(error){


            console.log(error);


            toast.error(

                error.response?.data?.message ||

                t("common.error")

            );


        }


    };







    return(


        <div className="edit-about">


            <h1>

                {t("about.edit")}

            </h1>





            <form onSubmit={handleSubmit}>



                <h2>

                    📌 {t("about.info")}

                </h2>





                <input

                    type="email"

                    placeholder={t("about.email")}

                    value={email}

                    onChange={
                        e=>setEmail(e.target.value)
                    }

                />





                <input

                    type="text"

                    placeholder={t("about.phone")}

                    value={phone}

                    onChange={
                        e=>setPhone(e.target.value)
                    }

                />





                <input

                    type="text"

                    placeholder={t("about.address")}

                    value={address}

                    onChange={
                        e=>setAddress(e.target.value)
                    }

                />





                <input

                    type="text"

                    placeholder={t("about.languages")}

                    value={languages}

                    onChange={
                        e=>setLanguages(e.target.value)
                    }

                />







                <h2>

                    🔗 {t("about.social")}

                </h2>





                <input

                    type="url"

                    placeholder="Facebook"

                    value={facebook}

                    onChange={
                        e=>setFacebook(e.target.value)
                    }

                />





                <input

                    type="url"

                    placeholder="Instagram"

                    value={instagram}

                    onChange={
                        e=>setInstagram(e.target.value)
                    }

                />





                <input

                    type="url"

                    placeholder="Twitter"

                    value={twitter}

                    onChange={
                        e=>setTwitter(e.target.value)
                    }

                />





                <input

                    type="url"

                    placeholder="LinkedIn"

                    value={linkedin}

                    onChange={
                        e=>setLinkedin(e.target.value)
                    }

                />







                <h2>

                    {t("about.french")}

                </h2>





                <input

                    type="text"

                    placeholder={t("about.diplomaFr")}

                    value={diplomaFr}

                    onChange={
                        e=>setDiplomaFr(e.target.value)
                    }

                />





                <textarea

                    rows="5"

                    placeholder={t("about.descriptionFr")}

                    value={descriptionFr}

                    onChange={
                        e=>setDescriptionFr(e.target.value)
                    }

                />







                <h2>

                     {t("about.english")}

                </h2>





                <input

                    type="text"

                    placeholder={t("about.diplomaEn")}

                    value={diplomaEn}

                    onChange={
                        e=>setDiplomaEn(e.target.value)
                    }

                />





                <textarea

                    rows="5"

                    placeholder={t("about.descriptionEn")}

                    value={descriptionEn}

                    onChange={
                        e=>setDescriptionEn(e.target.value)
                    }

                />






                <button type="submit">

                    {t("common.save")}

                </button>




            </form>


        </div>


    );


}


export default EditAbout;