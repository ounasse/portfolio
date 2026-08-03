import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import {
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaLinkedin,
    FaFacebook,
    FaInstagram,
    FaTwitter
} from "react-icons/fa";

import API from "../../services/api";

import "./Profile.css";

function Profile(){

    const { t, i18n } = useTranslation();

    const navigate = useNavigate();

    const isFR = i18n.language.startsWith("fr");

    const [profile, setProfile] = useState(null);

    useEffect(() => {

        getProfile();

    }, []);

    const getProfile = async () => {

        try{

            const res = await API.get("/about");

            setProfile(res.data);

        }catch(error){

            console.log(error);

        }

    };

    if(!profile){

        return <h2>{t("common.loading")}</h2>;

    }

    return(

        <section className="profile-page">

            <div className="profile-card">

                <img
                    src={`http://localhost:5000${profile.photo}`}
                    alt={profile.fullName}
                    className="profile-photo"
                />

                <h1>{profile.fullName}</h1>

                <h3>

                    {isFR
                        ? profile.diplomaFr
                        : profile.diplomaEn}

                </h3>

                <p>

                    {isFR
                        ? profile.descriptionFr
                        : profile.descriptionEn}

                </p>

                <div className="profile-info">

                    <p>

                        <FaEnvelope/>

                        {profile.email}

                    </p>

                    <p>

                        <FaPhone/>

                        {profile.phone}

                    </p>

                    <p>

                        <FaMapMarkerAlt/>

                        {profile.address}

                    </p>

                    <p>

                        🌍 {profile.languages}

                    </p>

                </div>

                <div className="profile-social">

                    {profile.facebook &&
                        <a
                            href={profile.facebook}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <FaFacebook/>
                        </a>
                    }

                    {profile.instagram &&
                        <a
                            href={profile.instagram}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <FaInstagram/>
                        </a>
                    }

                    {profile.twitter &&
                        <a
                            href={profile.twitter}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <FaTwitter/>
                        </a>
                    }

                    {profile.linkedin &&
                        <a
                            href={profile.linkedin}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <FaLinkedin/>
                        </a>
                    }

                </div>

                <div className="profile-buttons">

                    <button
                        className="edit-btn"
                        onClick={() => navigate("/dashboard/manage-profile")}
                    >
                        {t("profile.edit")}
                    </button>

                    {profile.cv &&

                        <a
                            href={`http://localhost:5000${profile.cv}`}
                            target="_blank"
                            rel="noreferrer"
                            className="cv-btn"
                        >
                            {t("profile.cv")}
                        </a>

                    }

                </div>

            </div>

        </section>

    );

}

export default Profile;