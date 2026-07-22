import { useParams, Link } from "react-router-dom";
import { URL_BASE } from "./Home";
import { useEffect, useState } from "react";
import Properties from "../components/Properties";

export const URL_IMAGE = "https://raw.githubusercontent.com/breatheco-de/swapi-images/refs/heads/master/public/images"

const SinglePage = () => {

    const params = useParams();
    const [properties, setProperties] = useState([]);

    const getLocalStorage = () => {
        const storage = localStorage.getItem("properties");
        return storage ? JSON.parse(storage) : [];
    }

    const itemProperties = async () => {
        try {
            const response = await fetch(`${URL_BASE}/${params.type}/${params.itemId}`);
            const data = await response.json();
            setProperties(data.result.properties);

            const storage = getLocalStorage();
            localStorage.setItem("properties", JSON.stringify([...storage, data.result.properties]));
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        const storage = getLocalStorage();
        const item = storage.find(item => item.url === `${URL_BASE}/${params.type}/${params.itemId}`)
        if (item) {
            setProperties(item);
        }
        else {
            itemProperties();
        }
    }, [params]);

    return (
        <div className="container mt-5">
            <div className="row">

                <div className="col">
                    <img className="rounded-2" src={`${URL_IMAGE}/${params.type}/${params.itemId}.jpg`} />
                </div>
                <div className="col">

                    {/* Nombre del ítem*/}
                    <h2 className="pb-3">{properties.name}</h2>

                    {/* Propiedades del ítem */}
                    <Properties properties={properties} params={params} />
                </div>
            </div>
            <div className="row my-5 pb-5">

                {/* Botón: Back to Home */}
                <Link to="/">
                    <button className="btn btn-dark" type="button">
                        <i className="fa-brands fa-galactic-senate fa-xl me-1"></i>
                        Back to Home
                    </button>
                </Link>
            </div>
        </div>
    )
}

export default SinglePage;