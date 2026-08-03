import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import API from "../../services/api";

import "./ResetPassword.css";


function ResetPassword(){


    const { token } = useParams();

    const navigate = useNavigate();

    const { t } = useTranslation();



    const [password,setPassword] = useState("");

    const [message,setMessage] = useState("");

    const [error,setError] = useState("");




    const handleSubmit = async(e)=>{

        e.preventDefault();


        setMessage("");

        setError("");



        try{


            await API.post(

                `/auth/reset-password/${token}`,

                {
                    password
                }

            );



            setMessage(

                t("reset.success")

            );



            setPassword("");



            setTimeout(()=>{

                navigate("/login");

            },2000);



        }catch(err){


            setError(

                err.response?.data?.message ||

                t("common.error")

            );


        }


    };





    return(

        <div className="reset-container">


            <h2>

                {t("reset.title")}

            </h2>




            <form onSubmit={handleSubmit}>


                <input

                    type="password"

                    placeholder={t("reset.password")}

                    value={password}

                    onChange={(e)=>{

                        setPassword(e.target.value);

                        setError("");

                    }}

                    required

                />




                <button type="submit">

                    {t("reset.submit")}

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



        </div>

    );

}


export default ResetPassword;