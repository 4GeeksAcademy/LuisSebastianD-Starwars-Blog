export const initialStore = () => {
  return {
    people: [],
    planets: [],
    vehicles: [],
    favorites: []
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'add_characters':
      return {
        ...store,
        people: action.payload
      };
    case 'add_planets':
      return {
        ...store,
        planets: action.payload
      }
    case 'add_vehicles':
      return {
        ...store,
        vehicles: action.payload
      }
    case 'add_favorites':
      return {
        ...store,
        favorites: [...store.favorites, action.payload]
      }
    case 'delete_favorite':
      return {
        ...store,
        favorites: store.favorites.filter(favorite => 
          !(favorite.category === action.payload.category && favorite.uid === action.payload.id))
      }
    default:
      throw Error('Unknown action.');
  }
}
