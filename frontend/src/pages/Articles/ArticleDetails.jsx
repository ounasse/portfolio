import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import API from "../../services/api";

import "./ArticleDetails.css";


function ArticleDetails(){


    const {id}=useParams();


    const {i18n,t}=useTranslation();


    const [article,setArticle]=useState(null);

    const [error,setError]=useState("");



    const isFR=i18n.language==="fr";





    useEffect(()=>{


        const getArticle=async()=>{


            try{


                const res=await API.get(

                    `/articles/${id}`

                );


                setArticle(res.data);



            }catch(error){


                console.log(error);


                setError(

                    t("articles.notFound")

                );


            }


        };



        getArticle();



    },[id,t]);









    if(error){


        return (

            <h2 className="error-message">

                {error}

            </h2>

        );

    }







    if(!article){


        return (

            <h2 className="loading">

                {t("common.loading")}

            </h2>

        );

    }






   const image = article.image;







return(


<div className="article-details">







<Link

to="/articles"

className="back-btn"

>

← {t("articles.back")}

</Link>









<h1>


{

isFR

?

article.titleFr

:

article.titleEn

}


</h1>









<div className="article-info">



<span>

✍️ {

article.author?.name

||

article.author

||

t("articles.admin")

}


</span>






<span>

📅 {


new Date(article.createdAt)

.toLocaleDateString(


isFR

?

"fr-FR"

:

"en-US",


{

day:"2-digit",

month:"long",

year:"numeric"

}


)


}



</span>




</div>









{

image &&


<img

className="main-image"

src={

`${import.meta.env.VITE_API_URL}${image}`

}

alt={

isFR

?

article.titleFr

:

article.titleEn

}

/>

}









{/* ================= LINKS ================= */}



<div className="article-links">







{

article.link &&


<a

href={article.link}

target="_blank"

rel="noreferrer"

className="linkedin-link"

>

🔗 {

t("articles.articleLink")

}


</a>


}









{

article.file &&


<a

href={

`${import.meta.env.VITE_API_URL}${article.file}`

}

target="_blank"

rel="noreferrer"

className="pdf-link"

>

📄 {

t("articles.openFile")

}


</a>


}






</div>









<div

className="content"


dangerouslySetInnerHTML={{


__html:


isFR

?

article.contentFr

:

article.contentEn



}}


/>








</div>


);


}



export default ArticleDetails;