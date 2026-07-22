import { useEffect, useState } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import SingleCard from "../components/SingleCard.jsx";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const URL_BASE = "https://www.swapi.tech/api"

export const Home = () => {

	const { store, dispatch } = useGlobalReducer();

	const getLocalStorage = () => {
		const storage = localStorage.getItem("store");
		return storage ? JSON.parse(storage) : {};
	}
	
	const getCharacters = async () => {
		try {
			const response = await fetch(`${URL_BASE}/people`);
			const data = await response.json();
			dispatch({ type: 'add_characters', payload: data.results });

			const storage = getLocalStorage();
			localStorage.setItem("store", JSON.stringify({...storage, characters: data.results}));
		} catch (error) {
			console.log(error);
		}
	}

	const getPlanets = async () => {
		try {
			const response = await fetch(`${URL_BASE}/planets`);
			const data = await response.json();
			dispatch({ type: 'add_planets', payload: data.results });
			
			const storage = getLocalStorage();
			localStorage.setItem("store", JSON.stringify({...storage, planets: data.results}));
		} catch (error) {
			console.log(error);
		}
	}

	const getVehicles = async () => {
		try {
			const response = await fetch(`${URL_BASE}/vehicles`);
			const data = await response.json();
			dispatch({ type: 'add_vehicles', payload: data.results });
			
			const storage = getLocalStorage();
			localStorage.setItem("store", JSON.stringify({...storage, vehicles: data.results}));
		} catch (error) {
			console.log(error);
		}
	}

	useEffect(() => {
		const storage = getLocalStorage();

		if(storage.characters){
			dispatch({type: 'add_characters', payload: storage.characters});
		} else{
			getCharacters();
		}

		if(storage.planets){
			dispatch({type: 'add_planets', payload: storage.planets});
		} else{
			getPlanets();
		}

		if(storage.vehicles){
			dispatch({type: 'add_vehicles', payload: storage.vehicles});
		} else{
			getVehicles();
		}
	}, []);

	return (
		<div className="container mt-5">
			<div className="mb-5">
				<h2>Characters</h2>
				<div className="container overflow-x-auto px-0 pb-2">
					<div className="row flex-nowrap">
						{store.people.map((character, index) => {
							return <SingleCard key={character.uid} type="people" item={character} />
						})}
					</div>
				</div>
			</div>
			<div className="mb-5">
				<h2>Planets</h2>
				<div className="container overflow-x-auto px-0 pb-2">
					<div className="row flex-nowrap">
						{store.planets.map((planet, index) => {
							return <SingleCard key={planet.uid} type="planets" item={planet} />
						})}
					</div>
				</div>
			</div>
			<div className="mb-5">
				<h2>Vehicles</h2>
				<div className="container overflow-x-auto px-0 pb-2">
					<div className="row flex-nowrap">
						{store.vehicles.map((vehicle, index) => {
							return <SingleCard key={vehicle.uid} type="vehicles" item={vehicle} />
						})}
					</div>
				</div>
			</div>
		</div>
	);
}; 