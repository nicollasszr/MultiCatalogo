import { useContext } from "react";
import { FavContext } from "../Contexts/FavContext";
import Card from "../Components/Card";
import dados from '../assets/dados.json'
import '../Styles/FavoritosPage.css';

function FavoritosPage(){

    const context = useContext(FavContext);

    if (context){
        const { Favoritos } = context;

        return(
    
            <section id="favoritos-page">
                <div className="favoritos-container">
                    <h1>Favoritos</h1>
                    <ul className="favorito-list">
                    {Favoritos.map((id) => {
                        if (id.startsWith("A")) {
                        return dados.animais
                            .filter((animal) => animal.id === id)
                            .map((animal) => <li key={animal.id}><Card item={animal} /></li>);
                        }
                        
                        else if (id.startsWith("L")) {
                        return dados.livros
                            .filter((livro) => livro.id === id)
                            .map((livro) => <li key={livro.id}><Card item={livro} /></li>);
                        }
                        
                        else {
                        return dados.pessoas
                            .filter((pessoa) => pessoa.id === id)
                            .map((pessoa) => <li key={pessoa.id}><Card item={pessoa} /></li>);
                        }
                    })}
    
                    </ul>
                </div>
            </section>
    
        )
    }
    else{
        console.log("Erro de tipagem FavoritosPage")
    }


}

export default FavoritosPage;