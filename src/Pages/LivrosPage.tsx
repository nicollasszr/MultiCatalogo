import dados from '../assets/dados.json'
import Card from '../Components/Card';
import '../Styles/LivrosPage.css';

function LivrosPage(){

    return(

        <section id="livros-page">
            <div className="livros-container">
                <h1>Livros</h1>
                <ul className="livro-list">
                    {dados.livros.map( (livro) => (<li key={livro.id}><Card item={livro}/></li>))}
                </ul>
            </div>
        </section>

    )

}

export default LivrosPage;