import axios from "axios";

import {
    showLoading,
    hideLoading
} from "./loadingService";

const api = axios.create({
    baseURL: "http://localhost:5000/api"
});

api.interceptors.request.use((config) => {

    if (!config.headers?.skipLoading) {
        showLoading();
    }

    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;

});
// api.interceptors.request.use((config) => {
//     const token = localStorage.getItem("token");

//     console.log("TOKEN =", token);

//     if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//     }

//     console.log(config.headers);

//     return config;
// });

api.interceptors.response.use(

    (response) => {

        if (!response.config.headers?.skipLoading) {

            setTimeout(() => {
                hideLoading();
            }, 800); 

        }

        return response;

    },

    (error) => {

        if (!error.config?.headers?.skipLoading) {

            setTimeout(() => {
                hideLoading();
            }, 1500);

        }

        return Promise.reject(error);

    }

);

export default api;