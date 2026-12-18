// External
import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"

// Internal
import { createOneFichaDeVehiculo, deleteOneFichaDeVehiculo , updateOneFichaDeVehiculo, getOneFichaDeVehiculo } from "../api/apiFichasDeVehiculos"

export function FormCreateFichaDeVehiculo() {
    // We save the internal functions of it
    // AKA (Python): useForm.function or useForm.module 
    // register: save data on a input form type
    // handleSubmit: self explanatory
    // formState: self explanatory
    // setValue: to place values on form fields
    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue
    } = useForm({
        defaultValues: {
            trabajadoEnLocal: "Inversiones J&R",
        },
    });

    // Declarationj of external functions
    const redirect = useNavigate();
    const params  = useParams();
    
    useEffect(() => {
       async function loadFicha(){
           if (params.id){
               console.log("gatthering");
               const res = await getOneFichaDeVehiculo(params.id);
               setValue("qrRelacionado", res.data.qrRelacionado ?? "");
               setValue("marca", res.data.marca ?? "");
               setValue("ano", res.data.ano ?? "");
               setValue("pais", res.data.pais ?? "");
               setValue("estado", res.data.estado ?? "");
               setValue("numeroDePlaca", res.data.numeroDePlaca ?? "");
               setValue("kilometrajeActual", res.data.kilometrajeActual ?? "");
               setValue("trabajadoEnLocal", res.data.trabajadoEnLocal ?? "");
           }  
       }
       loadFicha();
    }, [])
    
    
     // Way to handle submits on variable with function behavior
    const onSubmit = handleSubmit(async (data) => {
        // Se actualiza si no se esta creando
        if (params.id){
            console.log(params.id);
            console.log(data);
            await updateOneFichaDeVehiculo(params.id, data)
        }
        // Se crea si no se esta editando
        else{
            const payload = {
                qrRelacionado: Number(data.qrRelacionado),
                marca: data.marca.trim(),
                ano: data.ano.trim(),
                pais: data.pais.trim(),
                estado: data.estado.trim(),
                numeroDePlaca: data.numeroDePlaca.trim(),
                kilometrajeActual: data.kilometrajeActual.trim(),
                trabajadoEnLocal: (data.trabajadoEnLocal || "Inversiones J&R").trim(),
            };
            await createOneFichaDeVehiculo(payload);
        }
        
        // After the creation of the reg, redirect
        redirect("/fichaDeVehiculo");
    });

    return (
        <div>
            <form onSubmit={onSubmit}>
                <div>
                    <input
                        type="number"
                        placeholder="qrRelacionado (ID de QR)"
                        {...register("qrRelacionado", { required: true })}
                    />
                    {errors.qrRelacionado && <span>Este campo es requerido</span>}
                </div>

                <div>
                    <input
                        type="text"
                        placeholder="marca"
                        {...register("marca", { required: true, maxLength: 256 })}
                    />
                    {errors.marca && <span>Este campo es requerido</span>}
                </div>

                <div>
                    <input
                        type="text"
                        placeholder="ano"
                        {...register("ano", { required: true, maxLength: 256 })}
                    />
                    {errors.ano && <span>Este campo es requerido</span>}
                </div>

                <div>
                    <input
                        type="text"
                        placeholder="pais"
                        {...register("pais", { required: true, maxLength: 256 })}
                    />
                    {errors.pais && <span>Este campo es requerido</span>}
                </div>

                <div>
                    <input
                        type="text"
                        placeholder="estado"
                        {...register("estado", { required: true, maxLength: 256 })}
                    />
                    {errors.estado && <span>Este campo es requerido</span>}
                </div>

                <div>
                    <input
                        type="text"
                        placeholder="numeroDePlaca"
                        {...register("numeroDePlaca", { required: true, maxLength: 256 })}
                    />
                    {errors.numeroDePlaca && <span>Este campo es requerido</span>}
                </div>

                <div>
                    <input
                        type="text"
                        placeholder="kilometrajeActual"
                        {...register("kilometrajeActual", { required: true, maxLength: 256 })}
                    />
                    {errors.kilometrajeActual && <span>Este campo es requerido</span>}
                </div>

                <div>
                    <input
                        type="text"
                        placeholder="trabajadoEnLocal"
                        {...register("trabajadoEnLocal", { maxLength: 256 })}
                    />
                </div>

                <button type="submit">Save</button>
                
                {
                    params.id && (
                        <button
                            type="button"
                            onClick={async () => {
                                const accepted = window.confirm(
                                    "¿Estás seguro de eliminar esta ficha de vehículo?"
                                );
                                if (!accepted) return;
    
                                await deleteOneFichaDeVehiculo(params.id);
                                redirect("/fichaDeVehiculo");
                            }}
                        >
                            Delete
                        </button>
                    )
                }

            </form>
        </div>
    );
}