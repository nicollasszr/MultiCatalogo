import { useContext } from "react";
import { Link } from "react-router-dom";
import { FavContext } from "../Contexts/FavContext";
import '../Styles/Header.css'

function Header() {
  const context = useContext(FavContext);
  if (context){

    const { Favoritos } = context;

    return (
      <header className="main-header">
        <div className="header-logo-container">
          <h1>
            Multi
            <span>Catálogo</span>
          </h1>
        </div>

        <div className="header-nav-container">
          <nav>
            <ul className="header-nav-list">
              <li>
                <Link to="/animais" className="nav-link">Animais</Link>
              </li>
              <li>
                <Link to="/livros" className="nav-link">Livros</Link>
              </li>
              <li>
                <Link to="/pessoas" className="nav-link">Pessoas</Link>
              </li>
              <li>
                <Link to="/favoritos" className="nav-link">Favoritos ({Favoritos.length})</Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    );
  }
  else{
    console.log("Erro de tipagem Header")
  }
}

export default Header;