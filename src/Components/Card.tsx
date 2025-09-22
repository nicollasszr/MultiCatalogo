import FavButton from "./FavButton";
import '../Styles/Card.css'

interface Animal{
    id: string;
    nome: string;
    especie: string;
    imagem: string;
}

interface Livro{
    id: string;
    titulo: string;
    autor: string;
    ano: number;
    capa: string;
}

interface Pessoa{
    id: string;
    nome: string;
    nascimento: string;
    area: string;
    foto: string;
}

type DataItem = Animal | Livro | Pessoa;

function Card({item} : {item: DataItem}){

    if (item.id.startsWith("A")){

        const animal = item as Animal;

        return(

            <div className="card-item animal-card">
                <img src={animal.imagem} alt={animal.nome} className="card-image"/>
                <div className="card-content">
                    <h2 className="card-title">{animal.nome}</h2>
                    <h3 className="card-subtitle">Espécie: {animal.especie}</h3>
                    <FavButton id={animal.id}/>
                </div>
            </div>

        )
    }
    else if (item.id.startsWith("L")){

        const livro = item as Livro;

        return(

            <div className="card-item livro-card">
                <img src={livro.capa} alt={livro.titulo} className="card-image"/>
                <div className="card-content">
                    <h2 className="card-title"><strong>Título: </strong>{livro.titulo}</h2>
                    <h3 className="card-subtitle"><strong>Autor: </strong>{livro.autor}</h3>
                    <p className="card-text"><strong>Publicação: </strong>{livro.ano}</p>
                    {<FavButton id={livro.id}/>}
                </div>
            </div>

        )
    }
    else if (item.id.startsWith("P")){

        const pessoa = item as Pessoa;

        return(

            <div className="card-item pessoa-card">
                <img src={pessoa.foto} alt={pessoa.nome} className="card-image" />
                <div className="card-content">
                    <h2 className="card-title">{pessoa.nome}</h2>
                    <h3 className="card-subtitle"><strong>Area: </strong>{pessoa.area}</h3>
                    <p className="card-text"><strong>Nascimento: </strong>{pessoa.nascimento}</p>
                    <FavButton id={pessoa.id}/>
                </div>
            </div>

        )

    }
    return null;
}

export default Card;