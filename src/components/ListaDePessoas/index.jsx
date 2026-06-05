import { Container, Item, Lista, Titulo } from "./ListaDePessoa.style"


export default function ListaPessoas({ lista }) {
    //componente recebe uma "props" que vem do App, lista com as pessoas da API
  return (
    <Container>
      <Titulo>Pessoas cadastradas</Titulo>

      <Lista>
        {lista.map((pessoa) => (
          <Item key={pessoa.id} className="list-group-item">
            <strong>{pessoa.nome}</strong>
            <br />
            Email: {pessoa.email}
            <br />
            CPF: {pessoa.cpf}
          </Item>
        ))}
      </Lista>
    </Container>
  );
}
//essa parte vai apenas receber uma lista de pessoas e exibir elas