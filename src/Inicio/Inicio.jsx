import "./inicio.css";
import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

function Inicio({ stats }) {
  if (!stats) {
    return <h2 className="text-center mt-5">Cargando estadísticas...</h2>;
  }

  return (
    <div className="inicio-page">
      <Container>
        <h1 className="slackey-regular">Mi Álbum del Mundial 2026</h1>
        <h4 className="slackey-regular" style={{ marginBottom: "30px" }}>
          Resumen general de la colección
        </h4>

        {/* Primera fila: Obtenidas y Faltantes */}
        <Row className="mb-3">
          <Col md={4} sm={6} xs={12}>
            <Card className="stats-card">
              <Card.Body>Obtenidas: {stats.obtenidas}</Card.Body>
            </Card>
          </Col>
          <Col md={4} sm={6} xs={12}>
            <Card className="stats-card">
              <Card.Body>Faltantes: {stats.faltantes}</Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Segunda fila: Equipos Completados */}
        <Row>
          <Col md={4} sm={6} xs={12}>
            <Card className="stats-card">
              <Card.Body>Equipos Completados: {stats.equiposCompletados}</Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Inicio;

