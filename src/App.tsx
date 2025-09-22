import { Route, Routes } from 'react-router-dom'
import Header from './Components/Header'
import AnimaisPage from './Pages/AnimaisPage'
import LivrosPage from './Pages/LivrosPage'
import PessoasPage from './Pages/PessoasPage'
import FavProvider from './Contexts/FavContext'
import FavoritosPage from './Pages/FavoritosPage'

function App() {

  return (
    <>
    <FavProvider>
      <Header/>
      <Routes>
        <Route path='/animais' element={<AnimaisPage/>}></Route>
        <Route path='/livros' element={<LivrosPage/>}></Route>
        <Route path='/pessoas' element={<PessoasPage/>}></Route>
        <Route path='/favoritos' element={<FavoritosPage/>}></Route>
      </Routes>
    </FavProvider>

    </>
  )
}

export default App;
