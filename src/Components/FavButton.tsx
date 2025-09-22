import { useContext } from "react";
import { FavContext } from "../Contexts/FavContext";
import '../Styles/FavButton.css'

function FavButton({ id }: {id: string}) {

    const context = useContext(FavContext);
    if (context){

        const { Favoritos, setFavoritos } = context;
        
        return (
            <button
            className="fav-button"
            onClick={() => {
                {Favoritos.includes(id)? setFavoritos(Favoritos.filter((item) => item != id)) : setFavoritos([...Favoritos, id])}
            }}
            >
            {Favoritos.includes(id)? 'Desfavoritar' : 'Favoritar'}
            </button>
        );

    }
    else{
        console.log("Erro de tipagem FavButton")
    }

}

export default FavButton;