import React from "react";

const OrdenarColuna = ({ coluna, titulo, ordenacao, onOrdenar, mostrarIcone }) => {
  const ativo = ordenacao.coluna === coluna;
  const direcao = ordenacao.direcao;

  if (mostrarIcone === false){ 
    return <th> {<span style={{ }}></span>} {titulo} </th>
  }

  const renderSeta = () => {
    if (!ativo) return <span style={{ opacity: 0.5, marginLeft: -10 }}>⇅</span>;
    return (
      <span style={{ marginLeft: -10 }}>{direcao === "asc" ? "▲" : "▼"}</span>
    );
  };

  return (
    <th
      onClick={() => onOrdenar(coluna)}
      style={{ cursor: "pointer", userSelect: "none" }}
    >
      {renderSeta()} {titulo}
    </th>
  );
};

export default OrdenarColuna;
