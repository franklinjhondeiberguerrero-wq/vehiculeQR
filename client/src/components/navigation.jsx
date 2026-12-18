import { Link } from "react-router-dom";

// Just to list available routes
export function Navigation() {
    return (
        <div>
            <Link to="/outOfBounds"> out of bounds </Link> <p />
            <Link to="/fichaDeVehiculo"> ficha De Vehiculo </Link> <p />
            <Link to="/formCreateFichaDeVehiculo"> crear Ficha De Vehiculo </Link> <p />
        </div>
    )
}