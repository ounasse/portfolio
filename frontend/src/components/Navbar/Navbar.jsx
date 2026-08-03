import {
useState,
useEffect
} from "react";


import {
Link,
useNavigate
} from "react-router-dom";


import {
useTranslation
} from "react-i18next";


import {
useTheme
} from "../../context/ThemeContext";


import "./Navbar.css";



function Navbar(){



const [menuOpen,setMenuOpen]=useState(false);

const [scrolled,setScrolled]=useState(false);



const {
t,
i18n
}=useTranslation();



const {
theme,
toggleTheme
}=useTheme();



const navigate=useNavigate();



const token=localStorage.getItem("token");

const role=localStorage.getItem("role");





useEffect(()=>{

const scroll=()=>{

setScrolled(window.scrollY>50);

};


window.addEventListener(
"scroll",
scroll
);


return()=>{

window.removeEventListener(
"scroll",
scroll
)

}


},[]);





const changeLanguage = async (lang)=>{

    await i18n.changeLanguage(lang);

    localStorage.setItem("language", lang);

    console.log("Language changed:", i18n.language);

};





const closeMenu=()=>{

setMenuOpen(false);

};





const logout=()=>{


localStorage.removeItem("token");

localStorage.removeItem("role");


navigate("/login");


};





return(


<nav className={
scrolled
?
"navbar scrolled"
:
"navbar"
}>


<div className="logo">

<Link to="/">

Portfolio

</Link>

</div>



<div
className="menu-icon"
onClick={()=>setMenuOpen(!menuOpen)}
>

☰

</div>




<ul className={
menuOpen
?
"nav-links active"
:
"nav-links"
}>


<li>
<Link to="/">
{t("navbar.home")}
</Link>
</li>


<li>
<Link to="/about">
{t("navbar.about")}
</Link>
</li>


<li>
<Link to="/projects">
{t("navbar.projects")}
</Link>
</li>


<li>
<Link to="/experience">
{t("navbar.experience")}
</Link>
</li>


<li>
<Link to="/certificates">
{t("navbar.certificates")}
</Link>
</li>


<li>
<Link to="/articles">
{t("navbar.articles")}
</Link>
</li>


<li>
<Link to="/contact">
{t("navbar.contact")}
</Link>
</li>




<li>

<button
className="theme-btn"
onClick={toggleTheme}
>

{
theme==="dark"
?
"☀️"
:
"🌙"
}

</button>

</li>





{
token && role==="admin" &&

<li>

<Link to="/dashboard">

{t("navbar.dashboard")}

</Link>

</li>

}





{
!token

?

<li>

<Link to="/login">

{t("navbar.login")}

</Link>

</li>


:

<li>

<button
className="logout-btn"
onClick={logout}
>

{t("navbar.logout")}

</button>


</li>


}






<li className="lang">


<button
onClick={()=>changeLanguage("fr")}
className={
i18n.language==="fr"
?
"active-lang"
:
""
}
>

FR

</button>



<span>|</span>



<button
onClick={()=>changeLanguage("en")}
className={
i18n.language==="en"
?
"active-lang"
:
""
}
>

EN

</button>


</li>



</ul>



</nav>


)


}


export default Navbar;