import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Inicio from "./Inicio/Inicio";
import Coleccion from "./Coleccion/Coleccion";
import Equipos from "./equipos/Equipos";

function App() {
  const [stats, setStats] = useState(null);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio stats={stats} />} />
        <Route path="/coleccion" element={<Coleccion setStats={setStats} />} />
        <Route path="/equipos" element={<Equipos />} />
      </Routes>
    </>
  );
}

export default App;
