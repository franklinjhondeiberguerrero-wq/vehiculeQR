// External
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"

// Internal - Components
import { Navigation } from "./components/navigation";

// Internal - Pages
import { FichaDeVehiculos} from "./pages/fichaDeVehiculos";
import { FormCreateFichaDeVehiculo } from "./pages/formCreateFichaDeVehiculo";
import { OutOfBounds } from "./pages/outOfBounds"
 

function App() {
    return (
        <BrowserRouter>
            // Pseudo navigation for testing
            <Navigation />
            
            <Routes>
                // Default Redirect from root to message
                <Route path="/" element={<Navigate to="/outOfBounds" />} />
                
                // Para consultar las fichas de vehiculos disponibles
                <Route path="/outOfBounds" element={<OutOfBounds />} />
                
                // Para consultar las fichas de vehiculos disponibles
                <Route path="*" element={<Navigate to="/outOfBounds" replace />} />
                
                // Para consultar las fichas de vehiculos disponibles
                <Route path="/fichaDeVehiculo" element={<FichaDeVehiculos />} />
                
                // Para actualizar / eliminar una ficha 
                <Route path="/fichaDeVehiculo/:id" element={<FormCreateFichaDeVehiculo />} />
                
                // Para crear una ficha de un vehiculo
                <Route path="/formCreateFichaDeVehiculo" element={<FormCreateFichaDeVehiculo />} />
                
            </Routes>
        </BrowserRouter>
    )
}

export default App