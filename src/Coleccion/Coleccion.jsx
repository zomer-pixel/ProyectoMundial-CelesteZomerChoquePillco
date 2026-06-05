import "./coleccion.css";
import React, { useState, useEffect } from "react";
import { Container, Row, Col, Button, Form } from "react-bootstrap";

function Coleccion({ setStats }) {
  const [busqueda, setBusqueda] = useState("");
  const [figuritas, setFiguritas] = useState([]);
  const [loading, setLoading] = useState(true);

  const [nuevaFicha, setNuevaFicha] = useState({
    nombre: "",
    seleccion: "",
    numero: "",
    imagen: "",
    obtenida: false
  });

  useEffect(() => {
    setTimeout(() => {
      const data = [
        { id: 1, nombre: "Lionel Messi", seleccion: "Argentina", numero: 10, imagen: "/fichas/messi.jpg", obtenida: true },
        { id: 2, nombre: "Cristiano Ronaldo", seleccion: "Portugal", numero: 7, imagen: "/fichas/cristiano.jpg", obtenida: true },
        { id: 3, nombre: "Neymar Jr", seleccion: "Brasil", numero: 11, imagen: "/fichas/neymar.jpg", obtenida: false },
        { id: 4, nombre: "Kylian Mbappé", seleccion: "Francia", numero: 10, imagen: "/fichas/mbappe.jpg", obtenida: true },
        { id: 5, nombre: "Heung-Min Son", seleccion: "Corea del Sur", numero: 7, imagen: "/fichas/heungmin.jpg", obtenida: false },
        { id: 6, nombre: "Florian Wirtz", seleccion: "Alemania", numero: 27, imagen: "/fichas/florian.jpg", obtenida: true },
        { id: 7, nombre: "César Azpilicueta", seleccion: "España", numero: 2, imagen: "/fichas/cesar.jpg", obtenida: false },
        { id: 8, nombre: "Declan Rice", seleccion: "Inglaterra", numero: 41, imagen: "/fichas/declan.jpg", obtenida: true },
        { id: 9, nombre: "Nicolás Otamendi", seleccion: "Argentina", numero: 17, imagen: "/fichas/nicolas.jpg", obtenida: false }
      ];
      setFiguritas(data);
      setLoading(false);

      const obtenidas = data.filter(f => f.obtenida).length;
      const faltantes = data.length - obtenidas;
      setStats({ obtenidas, faltantes, equiposCompletados: 2 });
    }, 1500);
  }, [setStats]);

  const toggleEstado = (id) => {
    const nuevas = figuritas.map(f => f.id === id ? { ...f, obtenida: !f.obtenida } : f);
    setFiguritas(nuevas);

    const obtenidas = nuevas.filter(f => f.obtenida).length;
    const faltantes = nuevas.length - obtenidas;
    setStats({ obtenidas, faltantes, equiposCompletados: 2 });
  };

  const filtradas = figuritas.filter(f =>
    f.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    f.seleccion.toLowerCase().includes(busqueda.toLowerCase())
  );

  const agregarFicha = () => {
    if (!nuevaFicha.nombre || !nuevaFicha.seleccion || !nuevaFicha.numero || !nuevaFicha.imagen) return;
    const nueva = {
      ...nuevaFicha,
      id: figuritas.length + 1,
      obtenida: false
    };
    setFiguritas([...figuritas, nueva]);
    setNuevaFicha({ nombre: "", seleccion: "", numero: "", imagen: "", obtenida: false });
  };

  if (loading) return <h2 className="text-center mt-5">Cargando colección...</h2>;

  return (
    <Container className="mt-4">
      <h2 className="titulo-poppins">Mi Colección</h2>


      {/* Buscador */}
      <input
        type="text"
        placeholder="Buscar figurita..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        className="form-control mb-3"
      />

      {/* Formulario para añadir nueva ficha */}
      <Form className="mb-4">
        <Row>
          <Col md={3}><Form.Control placeholder="Nombre" value={nuevaFicha.nombre} onChange={(e) => setNuevaFicha({ ...nuevaFicha, nombre: e.target.value })} /></Col>
          <Col md={3}><Form.Control placeholder="Selección" value={nuevaFicha.seleccion} onChange={(e) => setNuevaFicha({ ...nuevaFicha, seleccion: e.target.value })} /></Col>
          <Col md={2}><Form.Control placeholder="Número" value={nuevaFicha.numero} onChange={(e) => setNuevaFicha({ ...nuevaFicha, numero: e.target.value })} /></Col>
          <Col md={3}><Form.Control placeholder="Ruta imagen (ej: /fichas/nuevo.jpg)" value={nuevaFicha.imagen} onChange={(e) => setNuevaFicha({ ...nuevaFicha, imagen: e.target.value })} /></Col>
          <Col md={1}><Button onClick={agregarFicha}>Añadir</Button></Col>
        </Row>
      </Form>

      {/* Renderizado de fichas */}
      <Row>
        {filtradas.map((f) => (
          <Col key={f.id} md={4} sm={6} xs={12} className="mb-3">
            <div className="figurita-card text-center">
              <img
                src={f.imagen}
                alt={f.nombre}
                style={{ width: "100px", height: "140px", objectFit: "cover", marginBottom: "10px" }}
              />
              <h5>{f.nombre}</h5>
              <p>{f.seleccion} – #{f.numero}</p>
              <p>{f.obtenida ? "Obtenida ✅" : "Faltante ❌"}</p>
              <Button onClick={() => toggleEstado(f.id)}>Cambiar Estado</Button>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Coleccion;
