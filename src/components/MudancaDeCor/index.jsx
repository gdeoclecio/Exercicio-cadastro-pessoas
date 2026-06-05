import { useEffect, useState } from "react";
import { Container, Titulo, Botao } from "./MudancaCor.style";

export default function MudancaDeCor() {
    const cores =["#009A44", "#FED100", "#DA121A", "#000000"];
    const[indice, setIndice] = useState(0);
   

    function mudarCor(){
        setIndice((prev) => (prev + 1) % cores.length);
        //ciclo 0-> 1-> 2-> 3-> 0
    }
    useEffect(()=>{
        //sempre que o indice mudar, o fundo da pagina muda de cor
        document.body.style.backgroundColor = cores[indice];
    },[indice]);
  return (
    <Container>
        <Titulo cor={cores[(indice + 1) % cores.length]}>Mudança de cor</Titulo>
        <Botao cor={cores[indice]} className="btn btn-primary" onClick={mudarCor}>Mudar cor</Botao>
       

   </Container>
  )
}
