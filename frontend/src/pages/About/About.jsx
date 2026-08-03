import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import API from "../../services/api";

import {
    FaFacebook,
    FaInstagram,
    FaTwitter,
    FaLinkedin
} from "react-icons/fa";

import "./About.css";


function About(){

    const [home,setHome] = useState(null);
    const [about,setAbout] = useState(null);

    const {t,i18n} = useTranslation();


    useEffect(()=>{

        getData();

    },[]);



    const getData = async()=>{

        try{

            const homeRes = await API.get("/home");
            const aboutRes = await API.get("/about");


            setHome(homeRes.data);
            setAbout(aboutRes.data);


        }catch(error){

            console.log(error);

        }

    };




    if(!home || !about){

        return (

            <h2 className="loading">

                {t("loading.text")}

            </h2>

        );

    }



    const isFR = i18n.language === "fr";



    return(

        <section className="about">

    <div className="about-container">


        {/* TITLE */}

        <h1 className="about-title">
            {isFR ? "À propos" : "About"}
        </h1>



        {/* IMAGE */}

        <div className="about-image">

            {
            home.image &&

            <img
                src={`${import.meta.env.VITE_API_URL}${home.image}`}
                alt="profile"
            />

            }

        </div>



        {/* NAME */}

        <h2 className="about-name">

            {home.firstName} {home.lastName}

        </h2>



        {/* SPECIALITY */}

        <h3 className="about-speciality">

            {
            isFR
            ?
            home.specialtyFr
            :
            home.specialtyEn
            }

        </h3>



        {/* DESCRIPTION */}

        <p className="about-description">

            {
            isFR
            ?
            about.descriptionFr
            :
            about.descriptionEn
            }

        </p>



        {/* INFO */}

        <div className="info">


            <p>
                <strong>Email:</strong>
                {about.email}
            </p>


            <p>
                <strong>
                {isFR ? "Téléphone:" : "Phone:"}
                </strong>
                {about.phone}
            </p>


            <p>
                <strong>
                {isFR ? "Adresse:" : "Address:"}
                </strong>
                {about.address}
            </p>


        </div>


    </div>

</section>

    );


}


export default About;