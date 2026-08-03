import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { useTranslation } from "react-i18next";

import API from "../../services/api";

import "./Login.css";



function Login(){


    const navigate = useNavigate();

    const { t } = useTranslation();
    const [showPassword, setShowPassword] = useState(false);




    const [email,setEmail] = useState("");

    const [password,setPassword] = useState("");

    const [error,setError] = useState("");









    const handleLogin = async(e)=>{


        e.preventDefault();


        setError("");




        try{


            const res = await API.post(

                "/auth/login",

                {

                    email,

                    password

                }

            );






            if(res.data.role !== "admin"){



                setError(

                    t("login.denied")

                );


                return;


            }









            localStorage.setItem(

                "token",

                res.data.token

            );



            localStorage.setItem(

                "role",

                res.data.role

            );









            navigate(

                "/dashboard"

            );






        }catch(error){



            setError(

                error.response?.data?.message ||

                t("login.error")

            );


        }


    };









    return(


        <div className="login-container">






            <h1>


                {t("login.title")}


            </h1>









            <form onSubmit={handleLogin}>







                <input


                    type="email"


                    placeholder={t("login.email")}


                    value={email}


                    onChange={(e)=>{


                        setEmail(e.target.value);

                        setError("");

                    }}


                    required


                />









                <div className="password-field">

    <input
        type={showPassword ? "text" : "password"}
        placeholder={t("login.password")}
        value={password}
        onChange={(e) => {
            setPassword(e.target.value);
            setError("");
        }}
        required
    />

    <button
        type="button"
        className="toggle-password"
        onClick={() => setShowPassword(!showPassword)}
    >
        {showPassword ? "🙈" : "👁️"}
    </button>

</div>









                <button type="submit">


                    {t("login.submit")}


                </button>









                <Link


                to="/forgot-password"


                className="forgot-link"


                >



                    {t("login.forgot")}



                </Link>







            </form>









            {

            error &&


            <p className="error">


                {error}


            </p>


            }







        </div>


    );


}



export default Login;