import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { useState } from "react";
import { URL_IMAGE } from "../pages/SinglePage";

const SingleCard = ({ item, type }) => {

    const { store, dispatch } = useGlobalReducer();

    const applyFavorite = () => {
        return store.favorites.some(favorite =>
            favorite.category === type && favorite.uid === item.uid) ? "fa-solid" : "fa-regular";
    }

    const addDeleteFavorite = () => {
        if (!store.favorites.some((favorite) =>
            favorite.category === type && favorite.uid === item.uid)) {
            dispatch({ type: 'add_favorites', payload: { ...item, category: type } });
        }
        if (store.favorites.some((favorite) =>
            favorite.category === type && favorite.uid === item.uid)) {
            dispatch({ type: 'delete_favorite', payload: { category: type, id: item.uid } });
        }
    }

    return (
        <div className="col-lg-4 col-sm-6 col-xs-12">
            <div className="card">
                <img className="image" src={`${URL_IMAGE}/${type}/${item.uid}.jpg`} />
                <div className="card-body">
                    <h5 className="card-title mb-4">{item.name}</h5>
                    <div className="d-flex justify-content-between">
                        
                        {/* Botón: Learn more */}
                        <Link to={`/details/${type}/${item.uid}`}>
                            <button className="btn btn-outline-dark">
                                Learn more
                            </button>
                        </Link>

                        {/* Icono de Favorito */}
                        <button className="btn btn-outline-warning" onClick={() => addDeleteFavorite()}>
                            <i className={`fa-heart ${applyFavorite()}`}></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SingleCard;