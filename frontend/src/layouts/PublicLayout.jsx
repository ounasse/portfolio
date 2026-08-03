import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import ScrollToTopButton from "../components/ScrollToTopButton/ScrollToTopButton";

function PublicLayout() {

    return (

        <>

            <Navbar />

            <Outlet />

            <Footer />

            <ScrollToTopButton />

        </>

    );

}

export default PublicLayout;