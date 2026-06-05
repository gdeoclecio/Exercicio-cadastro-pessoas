import { useState } from "react";
import {
  Container,
  Titulo,
  SubTitulo,
  Select,
  Lista,
  Item,
  Mensagem
} from "./listaDecarros.style"

const carros = [
  { id: 1, marca: "Toyota", modelo: "Corolla" },
  { id: 2, marca: "Honda", modelo: "Civic" },
  { id: 3, marca: "Ford", modelo: "Focus" },
  { id: 4, marca: "Toyota", modelo: "Yaris" }
];

export default function ListaDeCarros() {
  const [marcaSelecionada, setMarcaSelecionada] = useState("");

  const carrosFiltrados = carros.filter((carro) => {
    return (
      marcaSelecionada === "" || carro.marca === marcaSelecionada
    );
  });

  return (
    <Container className="container">
      <Titulo>Buscar modelo de carro</Titulo>

      <Select
        value={marcaSelecionada}
        onChange={(e) => setMarcaSelecionada(e.target.value)}
        className="form-select"
      >
        <option value="">Todos</option>
        <option value="Toyota">Toyota</option>
        <option value="Honda">Honda</option>
        <option value="Ford">Ford</option>
      </Select>

      <div className="container mt-4">
        <SubTitulo>Carros</SubTitulo>

        <Lista>
          {carrosFiltrados.length > 0 ? (
            carrosFiltrados.map((carro) => (
              <Item key={carro.id} className="list-group-item">
                <strong>{carro.marca}</strong> - {carro.modelo}
              </Item>
            ))
          ) : (
            <Mensagem>
              Nenhum carro encontrado
            </Mensagem>
          )}
        </Lista>
      </div>
    </Container>
  );
}