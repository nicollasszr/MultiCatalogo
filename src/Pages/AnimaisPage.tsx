import dados from '../assets/dados.json'
import Card from '../Components/Card';
import '../Styles/AnimaisPages.css'

function AnimaisPage(){

    return(

        <section id="animais-page">
            <div className="animais-container">
                <h1>Animais</h1>
                <ul className="animal-list">
                    {dados.animais.map( (animal) => (<li key={animal.id}><Card item={animal}/></li>))}
                </ul>
            </div>
        </section>

    )

}

export default AnimaisPage;