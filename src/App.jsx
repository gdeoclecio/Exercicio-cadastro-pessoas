import { useEffect, useState } from "react";
import Formulario from "./components/Formulario";
import ListaPessoas from "./components/ListaDePessoas";
import axios from "axios";
import BuscarPessoa from "./components/BuscarPessoaID";
import ListaDeCarros from "./components/ListaDeCarros";
import MudancaDeCor from "./components/MudancaDeCor";

export default function App() {
  const [pessoas, setPessoas]= useState([]);

  const fetchPessoas = () =>{
    axios.get("https://6a20bac4e96c1d13b587ce8f.mockapi.io/pessoas")
    .then((response) =>{
      setPessoas(response.data);
    })
    .catch(() => console.log("erro na requisição"));
  };
  useEffect(() =>{
    fetchPessoas();
  },[])
 
  return (
    <div>
      <MudancaDeCor/>
      <Formulario atualizarLista={fetchPessoas}/>
      <BuscarPessoa/>
      <ListaDeCarros/>
      <ListaPessoas lista ={pessoas}/>
      

    </div>
  )
}
