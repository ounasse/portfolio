import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import API from "../../services/api";

import "./ArticleList.css";


function ArticleList(){


    const { i18n,t } = useTranslation();


    const [articles,setArticles]=useState([]);

    const [search,setSearch]=useState("");

    const [page,setPage]=useState(1);

    const [totalPages,setTotalPages]=useState(1);

    // const [loading,setLoading]=useState(true);



    const isFR = i18n.language === "fr";






//     const getArticles = async()=>{


//         try{


//             setLoading(true);


//             const res = await API.get(
//     `/articles?page=${page}&limit=6&search=${search}`,
//     {
//         headers: {
//             skipLoading: true,
//         },
//     }
// );


//             setArticles(

//                 res.data.articles || []

//             );


//             setTotalPages(

//                 res.data.totalPages || 1

//             );



//         }catch(error){


//             console.log(error);


//         }finally{


//             setLoading(false);


//         }


//     };

const getArticles = async () => {

    try {

        const res = await API.get(
            `/articles?page=${page}&limit=6&search=${search}`,
            {
                headers: {
                    skipLoading: true,
                },
            }
        );

        setArticles(res.data.articles || []);
        setTotalPages(res.data.totalPages || 1);

    } catch (error) {

        console.log(error);

    }

};





    // useEffect(()=>{


    //     getArticles();


    // },[page,search]);









    // if(loading){


    //     return (

    //         <h2>

    //             {t("common.loading")}

    //         </h2>

    //     );

    // }

    useEffect(() => {

    const timer = setTimeout(() => {
        getArticles();
    }, 300);

    return () => clearTimeout(timer);

}, [page, search]);









return (

<div className="article-list">





<h1>

{t("articles.title")}

</h1>








<input

className="search-input"

type="text"

placeholder={t("articles.search")}

value={search}

onChange={(e)=>{


setSearch(e.target.value);

setPage(1);


}}

/>









<div className="article-grid">





{

articles.length === 0 ? (


<h3>

{t("articles.empty")}

</h3>


):(


articles.map((article)=>{


const image = article.image;





return (



<div

key={article._id}

className="article-card"

>









{/* IMAGE */}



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

"en-US",

{

day:"2-digit",

month:"long",

year:"numeric"

}

)

}


</p>










{

article.author && (


<p className="author">


{t("articles.author")} :


{" "}


{article.author.name}



</p>


)

}









{/* LINK LINKEDIN */}



{

article.link && (


<a

href={article.link}

target="_blank"

rel="noreferrer"

className="article-link"

>

🔗 LinkedIn / Article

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

{t("articles.file")}

</a>


)

}









<Link

to={`/articles/${article._id}`}

className="read-btn"

>


{t("articles.read")}


</Link>






</div>






</div>



);



})


)


}





</div>













{

totalPages > 1 && (


<div className="pagination">



<button

disabled={page===1}

onClick={()=>setPage(page-1)}

>

⬅

</button>






{

Array.from(

{length:totalPages},

(_,i)=>(


<button

key={i}

className={page===i+1 ? "active":""}

onClick={()=>setPage(i+1)}

>

{i+1}

</button>


)

)


}







<button

disabled={page===totalPages}

onClick={()=>setPage(page+1)}

>

➡

</button>





</div>


)

}





</div>


);


}


export default ArticleList;