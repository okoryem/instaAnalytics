// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'

const STADIUMS = [
  {
    name: "MetLife Stadium",
    city: "East Rutherford, USA",
    position: [40.8135, -74.0744],
  },
  {
    name: "Estadio Azteca",
    city: "Mexico City, Mexico",
    position: [19.3029, -99.1500],
  },
];

function App() {

  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <MapContainer
        center={[39.5, -98.35]} // Center of Noth America
        zoom={4}
        style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
          />

          {/* Stadium pins */}
          {STADIUMS.map((s) => (
            <Marker key={s.name} position={s.position}>
              <Popup>
                <strong>{s.name}</strong><br />
                {s.city}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
  )
}

export default App
