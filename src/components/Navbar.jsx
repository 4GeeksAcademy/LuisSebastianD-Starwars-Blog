import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { useEffect, useState } from "react";

export const Navbar = () => {

	const { store, dispatch } = useGlobalReducer();
	const [search, setSearch] = useState("");

	const autoComplete = () => {

		{/* Incluye la categoría */}
		const categoryIncluded = Object.entries(store).map(([type, list], index) => {
			return list.map((item, index) => {
				return {
					...item, category: type
				}
			})
		});

		{/* Búsqueda */}
		const itemsSearch = categoryIncluded.flat().filter(item =>
			item.name.toLowerCase().startsWith(search.toLowerCase()));

		{/* Muestra la búsqueda */}
		if (itemsSearch.length !== 0) {
			return itemsSearch.map((item, index) => {
				if (item.category !== "favorites") {
					return <li key={`${item.category}-${item.uid}`}>
						<Link className="dropdown-item"
							to={`/details/${item.category}/${item.uid}`}
							onClick={() => setSearch("")}>
							{item.name}
						</Link>
					</li>;
				}
			})
		}
		return <li className="dropdown-item">No results</li>
	}

	const favoriteList = () => {
		if (store.favorites.length === 0) return <li className="dropdown-item text-center">Empty</li>

		return store.favorites.map((favorite) => {
			return <li key={favorite.url} className="d-flex pe-2">
				<Link className="dropdown-item"
					to={`/details/${favorite.category}/${favorite.uid}`}>
					{favorite.name}
				</Link>
				<button className="trash-icon-style"
					onClick={(event) => {
						dispatch({
							type: 'delete_favorite', payload: {
								category: favorite.category, id: favorite.uid
							}
						});
						event.stopPropagation()
					}}>
					<i className="fa-solid fa-trash"></i>
				</button>
			</li>
		})

	}

	return (
		<nav className="navbar navbar-light bg-light mt-3">
			<div className="container">

				{/* Logo de Star Wars */}
				<Link to="/">
					<img src="https://upload.wikimedia.org/wikipedia/commons/7/7c/Starwarsbanneryo.png"
						style={{ height: "60px" }} />
				</Link>

				{/* Barra de búsqueda */}
				<div className="dropdown w-25">
					<input className="form-control dropdown-toggle"
						value={search}
						type="search"
						placeholder="Search"
						onChange={(event) => { setSearch(event.target.value) }} />
					<ul className={`w-100 dropdown-menu ${search === "" ? "" : "show"}`}>
						{autoComplete()}
					</ul>
				</div>

				{/* Botón Favoritos */}
				<div className="ml-auto">
					<div className="dropdown">
						<button className="btn btn-warning dropdown-toggle favorite"
							type="button"
							data-bs-toggle="dropdown">
							Favorites: {store.favorites.length}
						</button>
						<ul className="dropdown-menu dropdown-menu-end">
							{favoriteList()}
						</ul>
					</div>
				</div>
			</div>
		</nav>
	);
};