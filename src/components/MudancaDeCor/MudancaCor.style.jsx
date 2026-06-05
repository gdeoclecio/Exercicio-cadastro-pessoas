import styled from "styled-components";

export const Container = styled.div`
  text-align: center;
  margin-top: 50px;
`;


export const Titulo = styled.h1`
   color: ${(props) => props.cor};
`;


export const Botao = styled.button`
   color: black;
   border: none;
   padding: 10px 20 px;
   border-radius: 8px;
   cursor: pointer;


`;
