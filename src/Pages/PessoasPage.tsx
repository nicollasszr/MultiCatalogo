import dados from '../assets/dados.json'
import Card from '../Components/Card';
import '../Styles/PessoasPage.css'

function PessoasPage(){

    return(

        <section id="pessoas-page">
            <div className="pessoas-container">
                <h1>Pessoas</h1>
                <ul className="pessoa-list">
                    {dados.pessoas.map( (pessoa) => (<li key={pessoa.id}><Card item={pessoa}/></li>))}
                </ul>
            </div>
        </section>

    )

}

export default PessoasPage;