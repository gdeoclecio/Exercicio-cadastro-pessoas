import styled from "styled-components";

export const Container = styled.div`
  margin-top: 30px;
`;

export const Titulo = styled.h3`
  color: white;
  text-shadow: 2px 2px 4px black;
  margin-bottom: 20px;
`;

export const Botao = styled.button`
  background-color: blue;
  color: black;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background-color: orange;
  }
`;

export const CardPessoa = styled.div`
  margin-top: 20px;
  padding: 15px;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 8px;
  border: 1px solid #ddd;
`;