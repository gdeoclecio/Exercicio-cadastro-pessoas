import styled from "styled-components";

export const Container = styled.div`
  margin-top: 30px;
`;

export const Titulo = styled.h1`
  color: white;
 text-shadow: 2px 2px 4px black;
`;

export const Label = styled.label`
color: purple;
  font-weight: bold;
  display: block;
  margin-bottom: 5px;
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