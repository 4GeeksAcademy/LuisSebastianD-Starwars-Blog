const Properties = ({ properties, params }) => {

    const showByType = () => {
        if (params.type === "people") {
            return <ul className="properties-list">
                <li>
                    <i className="fa-brands fa-jedi-order me-3"></i>
                    Gender: {properties.gender}
                </li>
                <li>
                    <i className="fa-brands fa-jedi-order me-3"></i>
                    Skin color: {properties.skin_color}
                </li>
                <li><i className="fa-brands fa-jedi-order me-3"></i>
                    Hair color: {properties.hair_color}
                </li>
                <li><i className="fa-brands fa-jedi-order me-3"></i>
                    Height: {properties.height}
                </li>
                <li><i className="fa-brands fa-jedi-order me-3"></i>
                    Eye color: {properties.eye_color}
                </li>
                <li><i className="fa-brands fa-jedi-order me-3"></i>
                    Mass: {properties.mass}
                </li>
                <li><i className="fa-brands fa-jedi-order me-3"></i>
                    Birth year: {properties.birth_year}
                </li>
            </ul>
        }
        if (params.type === "planets") {
            return <ul className="properties-list">
                <li><i className="fa-brands fa-empire me-3"></i>
                    Climate: {properties.climate}
                </li>
                <li><i className="fa-brands fa-empire me-3"></i>
                    Surface water: {properties.surface_water}
                </li>
                <li><i className="fa-brands fa-empire me-3"></i>
                    Diameter: {properties.diameter}
                </li>
                <li><i className="fa-brands fa-empire me-3"></i>
                    Rotation period: {properties.rotation_period}
                </li>
                <li><i className="fa-brands fa-empire me-3"></i>
                    Terrain: {properties.terrain}
                </li>
                <li><i className="fa-brands fa-empire me-3"></i>
                    Gravity: {properties.gravity}
                </li>
                <li><i className="fa-brands fa-empire me-3"></i>
                    Orbital period: {properties.orbital_period}
                </li>
                <li><i className="fa-brands fa-empire me-3"></i>
                    Population: {properties.population}
                </li>
            </ul>
        }
        if (params.type === "vehicles") {
            return <ul className="properties-list">
                <li><i className="fa-brands fa-galactic-senate me-3"></i>
                    Consumables duration: {properties.consumables}
                </li>
                <li><i className="fa-brands fa-galactic-senate me-3"></i>
                    Cargo capacity: {properties.cargo_capacity}
                </li>
                <li><i className="fa-brands fa-galactic-senate me-3"></i>
                    Passengers: {properties.passengers}
                </li>
                <li><i className="fa-brands fa-galactic-senate me-3"></i>
                    Max. atmosphering speed: {properties.max_atmosphering_speed}
                </li>
                <li><i className="fa-brands fa-galactic-senate me-3"></i>
                    Crew: {properties.crew}
                </li>
                <li><i className="fa-brands fa-galactic-senate me-3"></i>
                    Length: {properties.length}
                </li>
                <li><i className="fa-brands fa-galactic-senate me-3"></i>
                    Model: {properties.model}
                </li>
                <li><i className="fa-brands fa-galactic-senate me-3"></i>
                    Cost in credits: {properties.cost_in_credits}
                </li>
                <li><i className="fa-brands fa-galactic-senate me-3"></i>
                    Manufacturer: {properties.manufacturer}
                </li>
                <li><i className="fa-brands fa-galactic-senate me-3"></i>
                    Vehicle class: {properties.vehicle_class}
                </li>
            </ul>
        }
    }

    return <>
        {showByType()}
    </>
}

export default Properties;