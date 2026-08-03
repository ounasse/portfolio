import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import API from "../../services/api";

import "./ForgotPassword.css";


function ForgotPassword(){

    const { t } = useTranslation();


    const [email,setEmail] = useState("");

    const [message,setMessage] = useState("");

    const [error,setError] = useState("");



    const handleSubmit = async(e)=>{

        e.preventDefault();


        setMessage("");

        setError("");


        try{


            const res = await API.post(

                "/auth/forgot-password",

                {
                    email
                }

            );


            setMessage(

                t("forgot.emailSent")

            );


            setEmail("");


        }catch(err){


            setError(

                err.response?.data?.message ||

                t("common.error")

            );


        }


    };



    return(

        <div className="forgot-container">


            <h2>
                {t("forgot.title")}
            </h2>



            <form onSubmit={handleSubmit}>


                <input

                    type="email"

                    placeholder={t("forgot.email")}

                    value={email}

                    onChange={(e)=>

                        setEmail(e.target.value)

                    }

                    required

                />



                <button type="submit">

                    {t("forgot.send")}

                </button>


            </form>




            {
                message &&

                <p className="success">

                    {message}

                </p>
            }





            {
                error &&

                <p className="error">

                    {error}

                </p>
            }





            <Link

                to="/login"

                className="back-login"

            >

                {t("forgot.back")}

            </Link>



        </div>

    );

}


export default ForgotPassword;