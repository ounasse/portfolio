import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import API from "./services/api";

import Navbar from "./components/Navbar/Navbar";

// ================= PUBLIC =================

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Projects from "./pages/Projects/Liste/ProjectList";
import ProjectDetails from "./pages/Projects/ProjectDetails/ProjectDetails";
import Experience from "./pages/Experience/Experience";
import Certificates from "./pages/Certificates/Certificates";
import Contact from "./pages/Contact/Contact";

import PublicLayout from "./layouts/PublicLayout";

// ================= ARTICLES =================

import ArticleList from "./pages/Articles/ArticleList";
import ArticleDetails from "./pages/Articles/ArticleDetails";

// ================= AUTH =================

import Login from "./pages/Login/Login";
import ForgotPassword from "./pages/Login/ForgotPassword";
import ResetPassword from "./pages/Login/ResetPassword";

// ================= ADMIN =================

import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./layouts/AdminLayout";

import Dashboard from "./pages/Dashboard/Dashboard";
import Profile from "./pages/Dashboard/profile";

import EditHome from "./pages/Home/EditHome";
import EditAbout from "./pages/About/EditAbout";

import ManageProjects from "./pages/Projects/ManageProjects";
import AddProject from "./pages/Projects/Ajouter/AddProject";
import EditProject from "./pages/Projects/Modifier/EditProject";

import ManageExperience from "./pages/Experience/ManageExperience";
import EditExperience from "./pages/Experience/EditExperience";
import AddExperience from "./pages/Experience/AddExperience";

import ManageCertificates from "./pages/Certificates/ManageCertificates";
import AddCertificate from "./pages/Certificates/AddCertificate";
import EditCertificate from "./pages/Certificates/EditCertificate";

import ManageArticles from "./pages/Articles/ManageArticles";
import AddArticle from "./pages/Articles/AddArticle";
import EditArticle from "./pages/Articles/EditArticle";

import ManageMessages from "./pages/Dashboard/ManageMessages";

import Settings from "./pages/Settings/Settings";
import ChangePassword from "./pages/Settings/ChangePassword";

// ================= OTHER =================

import Loading from "./pages/Loading/Loading";
import NotFound from "./pages/NotFound/NotFound";

import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import ScrollToTopButton from "./components/ScrollToTopButton/ScrollToTopButton";

function App() {
    useEffect(() => {

    const loadTitle = async () => {

        try {

            const res = await API.get("/home");

            document.title = `${res.data.lastName} ${res.data.firstName} | Portfolio`;

        } catch (error) {

            document.title = "Portfolio";

        }

    };

    loadTitle();

}, []);

    return (

        <>

            <ScrollToTop />

            <Loading />

            <Navbar />

            <Routes>

                {/* ================= PUBLIC ================= */}

                <Route element={<PublicLayout />}>

                    <Route path="/" element={<Home />} />

                    <Route path="/about" element={<About />} />

                    <Route path="/projects" element={<Projects />} />

                    {/* صفحة تفاصيل المشروع */}
                    <Route
                        path="/projects/:id"
                        element={<ProjectDetails />}
                    />

                    <Route path="/experience" element={<Experience />} />

                    <Route path="/certificates" element={<Certificates />} />

                    <Route path="/contact" element={<Contact />} />

                    <Route path="/articles" element={<ArticleList />} />

                    <Route
                        path="/articles/:id"
                        element={<ArticleDetails />}
                    />

                </Route>

                {/* ================= AUTH ================= */}

                <Route path="/login" element={<Login />} />

                <Route
                    path="/forgot-password"
                    element={<ForgotPassword />}
                />

                <Route
                    path="/reset-password/:token"
                    element={<ResetPassword />}
                />

                {/* ================= ADMIN ================= */}

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <AdminLayout />
                        </ProtectedRoute>
                    }
                >

                    <Route index element={<Dashboard />} />

                    <Route path="profile" element={<Profile />} />

                    <Route path="home" element={<EditHome />} />

                    <Route path="about" element={<EditAbout />} />

                    <Route path="projects" element={<ManageProjects />} />

                    <Route path="add-project" element={<AddProject />} />

                    <Route
                        path="edit-project/:id"
                        element={<EditProject />}
                    />

                    <Route
                        path="experience"
                        element={<ManageExperience />}
                    />

                    <Route
                        path="experience/add"
                        element={<AddExperience />}
                    />

                    <Route
                        path="experience/edit/:id"
                        element={<EditExperience />}
                    />

                    <Route
                        path="certificates"
                        element={<ManageCertificates />}
                    />

                    <Route
                        path="certificates/add"
                        element={<AddCertificate />}
                    />

                    <Route
                        path="certificates/edit/:id"
                        element={<EditCertificate />}
                    />

                    <Route
                        path="articles"
                        element={<ManageArticles />}
                    />

                    <Route
                        path="articles/add"
                        element={<AddArticle />}
                    />

                    <Route
                        path="articles/edit/:id"
                        element={<EditArticle />}
                    />

                    <Route
                        path="messages"
                        element={<ManageMessages />}
                    />

                    <Route
                        path="settings"
                        element={<Settings />}
                    />

                    <Route
                        path="settings/change-password"
                        element={<ChangePassword />}
                    />

                </Route>

                {/* ================= 404 ================= */}

                <Route path="*" element={<NotFound />} />

            </Routes>

            <ScrollToTopButton />

        </>

    );

}

export default App;