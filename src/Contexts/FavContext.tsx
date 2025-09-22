import { createContext, useState, type ReactNode } from "react";


//Criando o contexto e o useState
type ContextType = {
    Favoritos: string[];
    setFavoritos: React.Dispatch<React.SetStateAction<string[]>>;
    };

export const FavContext = createContext<ContextType | undefined>(undefined);

//Serve pra passar o children, pro provider conseguir encapsular os componentes
//Não mexe nisso aqui, ele faz com que o provider entenda que vão ser vários componentes la dentro
interface FavProviderProps {
    children: ReactNode;
}



function FavProvider( {children} : FavProviderProps){
    
    const [Favoritos, setFavoritos] = useState<string[]>([]);
    
    return(

        <FavContext.Provider value={ {Favoritos, setFavoritos} }>
            {children}
        </FavContext.Provider>

    )

}

export default FavProvider;