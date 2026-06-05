import React from "react";
import { Card, Button } from "react-bootstrap";

function FiguritaCard({ figurita, toggleEstado, toggleFavorito }) {
  return (
    <Card className="figurita-card">
      <Card.Body>
        <Card.Title>{figurita.nombre}</Card.Title>
        <Card.Text>
          Selección: {figurita.seleccion} <br />
          Número: {figurita.numero} <br />
          Estado: {figurita.obtenida ? "Obtenida ✅" : "Faltante ❌"}
        </Card.Text>
        <Button variant="secondary" onClick={() => toggleEstado(figurita.id)} className="me-2">
          Cambiar Estado
        </Button>
        <Button
          variant={figurita.favorita ? "warning" : "outline-warning"}
          onClick={() => toggleFavorito(figurita.id)}
        >
          ⭐
        </Button>
      </Card.Body>
    </Card>
  );
}

export default FiguritaCard;
