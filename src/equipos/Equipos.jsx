import React, { useState } from "react";
import { Container, Row, Col, Button, ProgressBar } from "react-bootstrap";
import "./equipos.css"; // asegúrate que exista este archivo

function Equipos() {
  const [equipoSeleccionado, setEquipoSeleccionado] = useState(null);

  const gruposData = [
    {
      grupo: "A",
      equipos: [
        { nombre: "México", escudo: "/banderas/mexico.jpg", jugadores: [
          { id: 1, nombre: "Jugador MEX 1", obtenida: true },
          { id: 2, nombre: "Jugador MEX 2", obtenida: false }
        ]},
        { nombre: "Sudáfrica", escudo: "/banderas/sudafricas.jpg", jugadores: [
          { id: 3, nombre: "Jugador RSA 1", obtenida: true },
          { id: 4, nombre: "Jugador RSA 2", obtenida: false }
        ]},
        { nombre: "Corea del Sur", escudo: "/banderas/corea del sur.jpg", jugadores: [
          { id: 5, nombre: "Jugador KOR 1", obtenida: false },
          { id: 6, nombre: "Jugador KOR 2", obtenida: true }
        ]},
        { nombre: "Chequia", escudo: "/banderas/republica checa.jpg", jugadores: [
          { id: 7, nombre: "Jugador CZE 1", obtenida: true },
          { id: 8, nombre: "Jugador CZE 2", obtenida: false }
        ]}
      ]
    },
    {
      grupo: "B",
      equipos: [
        { nombre: "Canadá", escudo: "/banderas/canada.jpg", jugadores: [
          { id: 9, nombre: "Jugador CAN 1", obtenida: true },
          { id: 10, nombre: "Jugador CAN 2", obtenida: false }
        ]},
        { nombre: "Bosnia-Herzegovina", escudo: "/banderas/bosnia.jpg", jugadores: [
          { id: 11, nombre: "Jugador BIH 1", obtenida: false },
          { id: 12, nombre: "Jugador BIH 2", obtenida: true }
        ]},
        { nombre: "Catar", escudo: "/banderas/qatar.jpg", jugadores: [
          { id: 13, nombre: "Jugador QAT 1", obtenida: true },
          { id: 14, nombre: "Jugador QAT 2", obtenida: false }
        ]},
        { nombre: "Suiza", escudo: "/banderas/suiza.jpg", jugadores: [
          { id: 15, nombre: "Jugador SUI 1", obtenida: false },
          { id: 16, nombre: "Jugador SUI 2", obtenida: true }
        ]}
      ]
    },
    {
      grupo: "C",
      equipos: [
        { nombre: "Brasil", escudo: "/banderas/brasil.jpg", jugadores: [
          { id: 17, nombre: "Jugador BRA 1", obtenida: true },
          { id: 18, nombre: "Jugador BRA 2", obtenida: false }
        ]},
        { nombre: "Marruecos", escudo: "/banderas/marruecos.jpg", jugadores: [
          { id: 19, nombre: "Jugador MAR 1", obtenida: false },
          { id: 20, nombre: "Jugador MAR 2", obtenida: true }
        ]},
        { nombre: "Haití", escudo: "/banderas/haiti.jpg", jugadores: [
          { id: 21, nombre: "Jugador HAI 1", obtenida: true },
          { id: 22, nombre: "Jugador HAI 2", obtenida: false }
        ]},
        { nombre: "Escocia", escudo: "/banderas/escocia.jpg", jugadores: [
          { id: 23, nombre: "Jugador SCO 1", obtenida: false },
          { id: 24, nombre: "Jugador SCO 2", obtenida: true }
        ]}
      ]
    },
    {
  grupo: "D",
  equipos: [
    { nombre: "Estados Unidos", escudo: "/banderas/estados unidos.jpg", jugadores: [
      { id: 25, nombre: "Jugador USA 1", obtenida: true },
      { id: 26, nombre: "Jugador USA 2", obtenida: false }
    ]},
    { nombre: "Paraguay", escudo: "/banderas/paraguay.jpg", jugadores: [
      { id: 27, nombre: "Jugador PAR 1", obtenida: false },
      { id: 28, nombre: "Jugador PAR 2", obtenida: true }
    ]},
    { nombre: "Australia", escudo: "/banderas/australia.jpg", jugadores: [
      { id: 29, nombre: "Jugador AUS 1", obtenida: true },
      { id: 30, nombre: "Jugador AUS 2", obtenida: false }
    ]},
    { nombre: "Turquía", escudo: "/banderas/turquia.jpg", jugadores: [
      { id: 31, nombre: "Jugador TUR 1", obtenida: false },
      { id: 32, nombre: "Jugador TUR 2", obtenida: true }
    ]}
  ]
},
{
  grupo: "E",
  equipos: [
    { nombre: "Alemania", escudo: "/banderas/alemania.jpg", jugadores: [
      { id: 33, nombre: "Jugador GER 1", obtenida: true },
      { id: 34, nombre: "Jugador GER 2", obtenida: false }
    ]},
    { nombre: "Curazao", escudo: "/banderas/curazao.jpg", jugadores: [
      { id: 35, nombre: "Jugador CUW 1", obtenida: false },
      { id: 36, nombre: "Jugador CUW 2", obtenida: true }
    ]},
    { nombre: "Costa de Marfil", escudo: "/banderas/costa de marfil.jpg", jugadores: [
      { id: 37, nombre: "Jugador CIV 1", obtenida: true },
      { id: 38, nombre: "Jugador CIV 2", obtenida: false }
    ]},
    { nombre: "Ecuador", escudo: "/banderas/ecuador.jpg", jugadores: [
      { id: 39, nombre: "Jugador ECU 1", obtenida: false },
      { id: 40, nombre: "Jugador ECU 2", obtenida: true }
    ]}
  ]
},
{
  grupo: "F",
  equipos: [
    { nombre: "Países Bajos", escudo: "/banderas/paises bajos.jpg", jugadores: [
      { id: 41, nombre: "Jugador NED 1", obtenida: true },
      { id: 42, nombre: "Jugador NED 2", obtenida: false }
    ]},
    { nombre: "Japón", escudo: "/banderas/japon.jpg", jugadores: [
      { id: 43, nombre: "Jugador JPN 1", obtenida: false },
      { id: 44, nombre: "Jugador JPN 2", obtenida: true }
    ]},
    { nombre: "Suecia", escudo: "/banderas/suecia.jpg", jugadores: [
      { id: 45, nombre: "Jugador SWE 1", obtenida: true },
      { id: 46, nombre: "Jugador SWE 2", obtenida: false }
    ]},
    { nombre: "Túnez", escudo: "/banderas/tunez.jpg", jugadores: [
      { id: 47, nombre: "Jugador TUN 1", obtenida: false },
      { id: 48, nombre: "Jugador TUN 2", obtenida: true }
    ]}
  ]
},
{
  grupo: "G",
  equipos: [
    { nombre: "Bélgica", escudo: "/banderas/belgica.jpg", jugadores: [
      { id: 49, nombre: "Jugador BEL 1", obtenida: true },
      { id: 50, nombre: "Jugador BEL 2", obtenida: false }
    ]},
    { nombre: "Egipto", escudo: "/banderas/egipto.jpg", jugadores: [
      { id: 51, nombre: "Jugador EGY 1", obtenida: false },
      { id: 52, nombre: "Jugador EGY 2", obtenida: true }
    ]},
    { nombre: "Irán", escudo: "/banderas/iran.jpg", jugadores: [
      { id: 53, nombre: "Jugador IRN 1", obtenida: true },
      { id: 54, nombre: "Jugador IRN 2", obtenida: false }
    ]},
    { nombre: "Nueva Zelanda", escudo: "/banderas/nueva zelanda.jpg", jugadores: [
      { id: 55, nombre: "Jugador NZL 1", obtenida: false },
      { id: 56, nombre: "Jugador NZL 2", obtenida: true }
    ]}
  ]
},
{
  grupo: "H",
  equipos: [
    { nombre: "España", escudo: "/banderas/espana.jpg", jugadores: [
      { id: 57, nombre: "Jugador ESP 1", obtenida: true },
      { id: 58, nombre: "Jugador ESP 2", obtenida: false }
    ]},
    { nombre: "Cabo Verde", escudo: "/banderas/cabo verde.jpg", jugadores: [
      { id: 59, nombre: "Jugador CPV 1", obtenida: false },
      { id: 60, nombre: "Jugador CPV 2", obtenida: true }
    ]},
    { nombre: "Arabia Saudita", escudo: "/banderas/arabia saudita.jpg", jugadores: [
      { id: 61, nombre: "Jugador KSA 1", obtenida: true },
      { id: 62, nombre: "Jugador KSA 2", obtenida: false }
    ]},
    { nombre: "Uruguay", escudo: "/banderas/uruguay.jpg", jugadores: [
      { id: 63, nombre: "Jugador URU 1", obtenida: false },
      { id: 64, nombre: "Jugador URU 2", obtenida: true }
    ]}
  ]
},
{
  grupo: "I",
  equipos: [
    { nombre: "Francia", escudo: "/banderas/francia.jpg", jugadores: [
      { id: 65, nombre: "Jugador FRA 1", obtenida: true },
      { id: 66, nombre: "Jugador FRA 2", obtenida: false }
    ]},
    { nombre: "Senegal", escudo: "/banderas/senegal.jpg", jugadores: [
      { id: 67, nombre: "Jugador SEN 1", obtenida: false },
      { id: 68, nombre: "Jugador SEN 2", obtenida: true }
    ]},
    { nombre: "Noruega", escudo: "/banderas/noruega.jpg", jugadores: [
      { id: 69, nombre: "Jugador NOR 1", obtenida: true },
      { id: 70, nombre: "Jugador NOR 2", obtenida: false }
    ]},
    { nombre: "Irak", escudo: "/banderas/irak.jpg", jugadores: [
      { id: 71, nombre: "Jugador IRQ 1", obtenida: false },
      { id: 72, nombre: "Jugador IRQ 2", obtenida: true }
    ]}
  ]
},
{
  grupo: "J",
  equipos: [
    { nombre: "Argelia", escudo: "/banderas/argelia.jpg", jugadores: [
      { id: 73, nombre: "Jugador ALG 1", obtenida: true },
      { id: 74, nombre: "Jugador ALG 2", obtenida: false }
    ]},
    { nombre: "Argentina", escudo: "/banderas/argentina.jpg", jugadores: [
      { id: 75, nombre: "Jugador ARG 1", obtenida: false },
      { id: 76, nombre: "Jugador ARG 2", obtenida: true }
    ]},
    { nombre: "Austria", escudo: "/banderas/austria.jpg", jugadores: [
      { id: 77, nombre: "Jugador AUT 1", obtenida: true },
      { id: 78, nombre: "Jugador AUT 2", obtenida: false }
    ]},
    { nombre: "Jordania", escudo: "/banderas/jordania.jpg", jugadores: [
      { id: 79, nombre: "Jugador JOR 1", obtenida: false },
      { id: 80, nombre: "Jugador JOR 2", obtenida: true }
    ]}
  ]
},
{
  grupo: "K",
  equipos: [
    { nombre: "Portugal", escudo: "/banderas/portugal.jpg", jugadores: [
      { id: 81, nombre: "Jugador POR 1", obtenida: true },
      { id: 82, nombre: "Jugador POR 2", obtenida: false }
    ]},
    { nombre: "Congo DR", escudo: "/banderas/congo dr.jpg", jugadores: [
      { id: 83, nombre: "Jugador COD 1", obtenida: false },
      { id: 84, nombre: "Jugador COD 2", obtenida: true }
    ]},
    { nombre: "Uzbekistán", escudo: "/banderas/uzbekistan.jpg", jugadores: [
      { id: 85, nombre: "Jugador UZB 1", obtenida: true },
      { id: 86, nombre: "Jugador UZB 2", obtenida: false }
    ]},
    { nombre: "Colombia", escudo: "/banderas/colombia.jpg", jugadores: [
      { id: 87, nombre: "Jugador COL 1", obtenida: false },
      { id: 88, nombre: "Jugador COL 2", obtenida: true }
    ]}
  ]
},
{
  grupo: "L",
  equipos: [
    { nombre: "Inglaterra", escudo: "/banderas/inglaterra.jpg", jugadores: [
      { id: 89, nombre: "Jugador ENG 1", obtenida: true },
      { id: 90, nombre: "Jugador ENG 2", obtenida: false }
    ]},
    { nombre: "Croacia", escudo: "/banderas/croacia.jpg", jugadores: [
      { id: 91, nombre: "Jugador CRO 1", obtenida: false },
      { id: 92, nombre: "Jugador CRO 2", obtenida: true }
    ]},
    { nombre: "Ghana", escudo: "/banderas/ghana.jpg", jugadores: [
      { id: 93, nombre: "Jugador GHA 1", obtenida: true },
      { id: 94, nombre: "Jugador GHA 2", obtenida: false }
    ]},
    { nombre: "Panamá", escudo: "/banderas/panama.jpg", jugadores: [
      { id: 95, nombre: "Jugador PAN 1", obtenida: false },
      { id: 96, nombre: "Jugador PAN 2", obtenida: true }
    ]}
  ]
}

  ];

  return (
    <Container className="mt-4">
      <h2>Equipos por Grupos</h2>

      {gruposData.map((grupo) => (
        <div key={grupo.grupo} className="mb-5">
          <h3>Grupo {grupo.grupo}</h3>
          <Row>
            {grupo.equipos.map((eq) => (
              <Col key={eq.nombre} md={3} sm={6} xs={12} className="mb-3">
                <div className="equipo">
                  <img
                    src={eq.escudo}
                    alt={eq.nombre}
                    style={{ width: "64px", marginBottom: "10px" }}
                  />
                  <h4>{eq.nombre}</h4>
                  <Button onClick={() => setEquipoSeleccionado(eq)}>
                    Ver Jugadores
                  </Button>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      ))}

      {equipoSeleccionado && (
        <div className="equipo-detalle mt-4">
          <h3>{equipoSeleccionado.nombre}</h3>
          <ul>
            {equipoSeleccionado.jugadores.map((j) => (
              <li key={j.id}>
                {j.nombre} – {j.obtenida ? "Obtenida ✅" : "Faltante ❌"}
              </li>
            ))}
          </ul>
          <ProgressBar
            now={
              (equipoSeleccionado.jugadores.filter((j) => j.obtenida).length /
                equipoSeleccionado.jugadores.length) *
              100
            }
            label={`${Math.round(
              (equipoSeleccionado.jugadores.filter((j) => j.obtenida).length /
                equipoSeleccionado.jugadores.length) *
                100
            )}%`}
          />
        </div>
      )}
    </Container>
  );
}

export default Equipos;
