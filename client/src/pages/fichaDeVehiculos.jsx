// External
import { useEffect, useState } from "react" 
import { useNavigate } from "react-router-dom"
// Internal
import { getAllFichasDeVehiculos } from "../api/apiFichasDeVehiculos"

// For consult the data on the backend
// related to the fichaDeVehiculos
export function FichaDeVehiculos() {
    // Arreglo de [data, dataObjects]
    // como un arreglo vacio ([])
    const [fichas, setFichas] = useState([])
    
    // Apenas se cargue la pagina (useEffect)
    useEffect(() => {
         console.log("Pagina cargada");
         
         // Definicion de funcion asincrona (async)
         // con espera (await) de los datos
         async function cargarFichas(){
             // Constante que guardara los datos de la BD
             // de la consulta realizada en getAllFichasDeVehiculos()
             const respuesta = await getAllFichasDeVehiculos();
             console.log(respuesta);
             setFichas(respuesta.data)    
         }
         // Llamado de la funcion definida
         cargarFichas()
                         
    }, [])
    
    const navigate = useNavigate()
    
    /*  
        AKA (Python): for ficha in fichas
        {fichas.map(ficha => ())}
        
        AKA (Python): <div key={ficha.id or ficha.numeroDePlaca or index}>
        <div key={ficha.id ?? ficha.numeroDePlaca ?? index}>
    */
    return  <div>
        {fichas.map(ficha => (
            <div 
                key={ficha.id ?? ficha.numeroDePlaca ?? index} 
                style= {{background: "green"}}
                onClick={() => {
                    navigate(`/fichaDeVehiculo/${ficha.id}`)
                }}
            >
                <p>{ficha.id}</p>
                <p>{ficha.qrRelacionado}</p>
                <p>{ficha.marca}</p>
                <p>{ficha.ano}</p>
                <p>{ficha.pais}</p>
                <p>{ficha.estado}</p>
                <p>{ficha.numeroDePlaca}</p>
                <hr />
            </div>
        ))}   
        </div>;
    }