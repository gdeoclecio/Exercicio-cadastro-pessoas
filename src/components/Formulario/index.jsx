import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import {
  Container,
  Titulo,
  Label,
  Botao
} from "./Formulario.style";

export default function Formulario({ atualizarLista }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");

  function cadastrarPessoa(e) {
    e.preventDefault();

    const newPost = {
      nome,
      email,
      cpf,
    };

    axios
      .post(
        "https://6a20bac4e96c1d13b587ce8f.mockapi.io/pessoas",
        newPost)
      .then((response) => {
        console.log(response.data);

        atualizarLista();

        setNome("");
        setEmail("");
        setCpf("");

        alert(`Fulano: ${nome} foi cadastrado com sucesso!`);
      })
      .catch((error) => {
        console.log("Erro na requisição", error);
      });
  }

  return (
    <Container className="container">
      <Titulo>Cadastro de Pessoas</Titulo>

      <form onSubmit={cadastrarPessoa}>
        <div className="row">
          <div className="col-md-6">
            <Label htmlFor="nome">
              Nome:
            </Label>

            <input
              type="text"
              id="nome"
              name="nome"
              placeholder="Preencha o nome"
              value={nome}
              className="form-control mb-3"
              required
              onChange={(e) => setNome(e.target.value)}
            />

            <Label htmlFor="email">
              Email:
            </Label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Preencha o email"
              value={email}
              className="form-control mb-3"
              required
              onChange={(e) => setEmail(e.target.value)}
            />

            <Label htmlFor="cpf">
              CPF:
            </Label>

            <input
              type="text"
              id="cpf"
              name="cpf"
              placeholder="Preencha o CPF"
              value={cpf}
              className="form-control mb-3"
              required
              onChange={(e) => setCpf(e.target.value)}
            />

            <Botao type="submit">
              Cadastrar
            </Botao>
          </div>
        </div>
      </form>
    </Container>
  );
}