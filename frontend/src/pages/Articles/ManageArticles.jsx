import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Swal from "sweetalert2";
import toast from "react-hot-toast";

import API from "../../services/api";

import "./ManageArticles.css";



function ManageArticles(){


    const { t, i18n } = useTranslation();


    const isFR = i18n.language === "fr";



    const [articles,setArticles] = useState([]);

    const [search,setSearch] = useState("");







    // ================= GET ARTICLES =================


    const getArticles = async()=>{


        try{


            const res = await API.get(
    `/articles?search=${search}`,
    {
        headers: {
            skipLoading: true
        }
    }
);


            setArticles(

                res.data.articles || []

            );



        }catch(error){


            console.log(error);


        }


    };







    useEffect(()=>{


        getArticles();


    },[search]);









    // ================= DELETE =================


    const deleteArticle = async(id)=>{


        const result = await Swal.fire({


            title:t("articles.delete"),


            text:t("articles.confirmDelete"),


            icon:"warning",


            showCancelButton:true,


            confirmButtonColor:"#d33",


            cancelButtonColor:"#3085d6",


            confirmButtonText:t("common.yes"),


            cancelButtonText:t("common.cancel")


        });





        if(!result.isConfirmed)

            return;






        try{


            await API.delete(

                `/articles/${id}`

            );



            toast.success(

                t("articles.deleted")

            );



            getArticles();




        }catch(error){


            toast.error(

                error.response?.data?.message ||

                t("common.error")

            );


        }


    };













    return (



<div className="manage-articles">







<div className="articles-header">


<h1>

{t("articles.manage")}

</h1>




<Link

to="/dashboard/articles/add"

className="add-btn"

>


+ {t("articles.add")}


</Link>



</div>









<input


className="search-input"


type="text"


placeholder={t("articles.search")}


value={search}



onChange={(e)=>{


setSearch(e.target.value);


}}


/>









<div className="articles-grid">






{

articles.length === 0 ? (



<p>

{t("articles.empty")}

</p>



) : (




articles.map((article)=>{



    const image = article.image;





return (



<div

className="article-card"

key={article._id}

>









{/* MAIN IMAGE */}



{

image && (



<img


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



className="article-image"



/>



)


}









<div className="article-content">






<h2>


{

isFR

?

article.titleFr

:

article.titleEn


}



</h2>









<p>


{

new Date(article.createdAt)

.toLocaleDateString(


isFR

?

"fr-FR"

:

"en-US"



)

}



</p>













{

article.author && (



<p className="author">


{t("articles.author")}

:

{" "}

{article.author.name}



</p>



)


}












{/* LINK */}



{

article.link && (



<a


href={article.link}


target="_blank"


rel="noreferrer"


className="article-link"


>


🔗 {t("articles.link")}


</a>



)


}









{/* FILE */}



{

article.file && (



<a


href={

`${import.meta.env.VITE_API_URL}${article.file}`

}


target="_blank"


rel="noreferrer"


className="article-file"


>


📄 {t("articles.openFile")}


</a>



)


}









<div className="article-actions">





<Link


to={`/articles/${article._id}`}


className="view-btn"


>


{t("articles.view")}



</Link>









<Link


to={`/dashboard/articles/edit/${article._id}`}


className="edit-btn"


>


{t("articles.edit")}



</Link>









<button


className="delete-btn"


onClick={()=>deleteArticle(article._id)}


>


{t("articles.delete")}



</button>






</div>








</div>






</div>



);



})


)


}







</div>






</div>



);


}



export default ManageArticles;