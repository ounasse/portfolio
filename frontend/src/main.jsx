import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";

import "./index.css";
import "./i18n/i18n";

import { ThemeProvider } from "./context/ThemeContext";
import { LoadingProvider } from "./context/LoadingContext";

import { Toaster } from "react-hot-toast";



ReactDOM.createRoot(
    document.getElementById("root")
).render(


<BrowserRouter>


<ThemeProvider>


<LoadingProvider>


<Toaster

position="top-right"

toastOptions={{

    success:{

        style:{

            background:"#00abf0",

            color:"#fff",

            fontSize:"16px"

        }

    },


    error:{

        style:{

            background:"#ff4d4d",

            color:"#fff",

            fontSize:"16px"

        }

    }

}}

/>


<App />


</LoadingProvider>


</ThemeProvider>


</BrowserRouter>


);