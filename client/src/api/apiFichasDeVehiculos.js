// For petitions
import axios from "axios" 

export const getAllFichasDeVehiculos = () => {
    // THE URL MUST BE LINK TO A URL ON
    // SETTINGS.PY OF THE DJANGO PROYECT
    
    // Consult data (with axios) on DB of fichasDeVehiculos
    // & wich its return as JSON  
    return axios.get("http://127.0.0.1:8000/main/api/v1/fichasDeVehiculos/");
    
}

export const createOneFichaDeVehiculo = (data) => {
   return axios.post("http://127.0.0.1:8000/main/api/v1/fichasDeVehiculos/", data);
}

export const deleteOneFichaDeVehiculo = (id) => {
   return axios.delete(`http://127.0.0.1:8000/main/api/v1/fichasDeVehiculos/${id}/`);
}

export const updateOneFichaDeVehiculo = (id, data) => {
   return axios.put(
        `http://127.0.0.1:8000/main/api/v1/fichasDeVehiculos/${id}/`,
        data
    );
}

export const getOneFichaDeVehiculo = (id) => {
   return axios.get(`http://127.0.0.1:8000/main/api/v1/fichasDeVehiculos/${id}/`);
}