import axios from "axios";

import {
    showLoading,
    hideLoading
} from "../services/loadingService";

const API = axios.create({

    baseURL: `${import.meta.env.VITE_API_URL}/api`

});

API.interceptors.request.use(

    (config) => {

        showLoading();

        const token = localStorage.getItem("token");

        if (token) {

            config.headers.Authorization = `Bearer ${token}`;

        }

        return config;

    },

    (error) => {

        hideLoading();

        return Promise.reject(error);

    }

);

API.interceptors.response.use(

    (response) => {

        hideLoading();

        return response;

    },

    (error) => {

        hideLoading();

        return Promise.reject(error);

    }

);

export default API;