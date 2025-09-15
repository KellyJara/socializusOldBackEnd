import axios from 'axios';

import { hostname } from '../../../hostName/hostName';


const Axios = axios.create({
    baseURL: `${hostname}`
});

// Intercepteur de requête pour ajouter le token automatiquement
Axios.interceptors.request.use(
    (config) => {
        // Récupérez le token depuis votre stockage 
        const token = localStorage.getItem('authToken'); 

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

const setToken = (token: string) => {
    console.log("the token in setToken", token);
    Axios.defaults.headers.common.Authorization = token ? `Bearer ${token}` : '';
    console.log("the header after set theb= token ", Axios.defaults.headers.common.Authorization );
};

export default Axios;

export { setToken };