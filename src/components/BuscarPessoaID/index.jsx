import axios from "axios"
import { useState } from "react"
import {
  Container,
  Titulo,
  Botao,
  CardPessoa
} from "./BuscarPessoa.style";

export default function BuscarPessoa() {
    const[id, setId]= useState("");
    const[pessoa, setPessoa]= useState(null);

    function buscarPorId(){
        axios.get("https://6a20bac4e96c1d13b587ce8f.mockapi.io/pessoas/" + id)
        .then((response) =>{
            setPessoa(response.data);
        })
        .catch((error)=>{
            console.log("Erro ao buscar pessoa", error);
            setPessoa(null);
            alert("Pessoa não encontrada!")
        });
    }
  return (
    <Container className="container">
        <Titulo>Buscar pessoa por ID</Titulo>
        <input type="text"
        className="form-control mb-2"
        placeholder="Digite o ID"
        value={id}
        onChange={(e)=> setId(e.target.value)} />
        <Botao onClick={buscarPorId}>Buscar</Botao>

        {pessoa &&(
            <CardPessoa>
                <p><strong>Nome:</strong>{pessoa.nome}</p>
                <p><strong>Email:</strong>{pessoa.email}</p>
                <p><strong>CPF:</strong>{pessoa.cpf}</p>
            </CardPessoa>
        )}

    </Container>
  )
}
