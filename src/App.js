import { useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import 'leaflet/dist/leaflet.css'
import './App.css'

const donneesStats = [
  { nom: 'COCODY', valeur: 45, couleur: '#ff7043' },
  { nom: 'ANGRE', valeur: 38, couleur: '#ff7043' },
  { nom: 'PLATEAU', valeur: 32, couleur: '#ff7043' },
  { nom: 'MARCORY', valeur: 28, couleur: '#2196F3' },
  { nom: 'YOPOUGON', valeur: 25, couleur: '#2196F3' },
  { nom: 'ABOBO', valeur: 20, couleur: '#2196F3' },
  { nom: 'TREICHVILLE', valeur: 18, couleur: '#2196F3' },
  { nom: 'ADJAME', valeur: 15, couleur: '#2196F3' },
]

function Header() {
  return (
    <header style={{
      backgroundColor: '#1a1a2e',
      color: 'white',
      padding: '20px',
      textAlign: 'center',
      borderBottom: '3px solid #ff7043'
    }}>
      <h1>🗺️ Dashboard d'Analyse Spatiale</h1>
      <p style={{ color: '#aaaaaa', margin: 0 }}>
        KODJO Kablan Valentin Martial Géomaticien & Data Scientist
      </p>
    </header>
  )
}

function Stats() {
  const data = [
    { label: 'Agences CI', valeur: 327, couleur: '#ff7043' },
    { label: 'Garderies Floride', valeur: 2800, couleur: '#2196F3' },
    { label: 'Comtés analysés', valeur: 67, couleur: '#4CAF50' },
    { label: 'Projets réalisés', valeur: 2, couleur: '#9C27B0' },
  ]
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '16px',
      margin: '30px 0'
    }}>
      {data.map(d => (
        <div key={d.label} style={{
          backgroundColor: '#16213e',
          border: `2px solid ${d.couleur}`,
          borderRadius: '12px',
          padding: '20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '36px', fontWeight: 'bold', color: d.couleur }}>
            {d.valeur.toLocaleString()}
          </div>
          <div style={{ color: '#aaaaaa', marginTop: '8px' }}>{d.label}</div>
        </div>
      ))}
    </div>
  )
}

function Graphique() {
  return (
    <div style={{
      backgroundColor: '#16213e',
      borderRadius: '12px',
      padding: '20px',
      border: '1px solid #333',
      marginBottom: '30px'
    }}>
      <h2 style={{ color: 'white', marginTop: 0 }}>📊 Top 8 Quartiers  Agences immobilières en Côte d'Ivoire</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={donneesStats}>
          <XAxis dataKey="nom" tick={{ fill: '#aaa', fontSize: 12 }} />
          <YAxis tick={{ fill: '#aaa' }} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #ff7043', color: 'white' }}
          />
          <Bar dataKey="valeur" radius={[6, 6, 0, 0]}>
            {donneesStats.map((entry, index) => (
              <Cell key={index} fill={entry.couleur} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

function CarteLeaflet() {
  const agences = [
    { nom: "A2K IMMOBILIER", lat: 5.302499, lon: -3.944709, quartier: "KOUMASSI" },
    { nom: "ABIDJAN IMMOBILIER SERVICE", lat: 5.382863, lon: -3.972108, quartier: "ANGRE" },
    { nom: "AGENCE CONSEIL IMMOBILIER", lat: 5.365450, lon: -3.928946, quartier: "COCODY" },
    { nom: "AFRIQUE IMMOBILIER", lat: 5.390087, lon: -3.986104, quartier: "COCODY" },
    { nom: "AGENCE ABIDJANAISE DE GESTION", lat: 5.379308, lon: -3.992483, quartier: "PLATEAU" },
    { nom: "AGENCE CENTRALE DE GESTION", lat: 5.303000, lon: -3.983000, quartier: "MARCORY" },
  ]

  return (
    <div style={{
      backgroundColor: '#16213e',
      borderRadius: '12px',
      padding: '20px',
      border: '1px solid #333',
      marginBottom: '30px'
    }}>
      <h2 style={{ color: 'white', marginTop: 0 }}>🗺️ Carte des Agences Immobilières en Côte d'Ivoire</h2>
      <div style={{ borderRadius: '10px', overflow: 'hidden' }}>
        <MapContainer
          center={[5.36, -3.97]}
          zoom={12}
          style={{ height: '400px', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="© OpenStreetMap"
          />
          {agences.map((a, i) => (
            <CircleMarker
              key={i}
              center={[a.lat, a.lon]}
              radius={8}
              color="#ff7043"
              fillColor="#ff7043"
              fillOpacity={0.8}
            >
              <Popup>
                <b>{a.nom}</b><br />
                Quartier : {a.quartier}
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </div>
  )
}

function ProjetCard({ titre, description, technos, couleur, lienCarte }) {
  const [survol, setSurvol] = useState(false)
  return (
    <div
      onMouseEnter={() => setSurvol(true)}
      onMouseLeave={() => setSurvol(false)}
      style={{
        backgroundColor: survol ? '#2a2a3e' : '#16213e',
        border: `2px solid ${couleur}`,
        borderRadius: '12px',
        padding: '20px',
        transition: 'all 0.3s ease',
        transform: survol ? 'translateY(-5px)' : 'translateY(0)',
        boxShadow: survol ? `0 8px 20px ${couleur}44` : 'none'
      }}
    >
      <h2 style={{ color: couleur, marginTop: 0 }}>{titre}</h2>
      <p style={{ color: '#cccccc' }}>{description}</p>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
        {technos.map(t => (
          <span key={t} style={{
            backgroundColor: couleur + '33',
            color: couleur,
            padding: '4px 10px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 'bold'
          }}>{t}</span>
        ))}
      </div>
      <button
        onClick={() => window.open(lienCarte, '_blank')}
        style={{
          backgroundColor: couleur,
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: 'bold',
          fontSize: '14px',
          width: '100%'
        }}
      >
        🗺️ Voir la carte interactive
      </button>
    </div>
  )
}

function App() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0f0f23', fontFamily: 'Arial, sans-serif' }}>
      <Header />
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
        <Stats />
        <Graphique />
        <CarteLeaflet />
        <h2 style={{ color: 'white', marginBottom: '20px' }}>🚀 Mes Projets</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '40px' }}>
          <ProjetCard
            titre="🌍 Agences Immobilières en Côte d'Ivoire"
            description="Cartographie interactive de 327 agences immobilières avec analyse de densité par quartier, popups détaillés et barre de recherche."
            technos={['Python', 'GeoPandas', 'Folium', 'Shapefile']}
            couleur="#ff7043"
            lienCarte="/carte_agences_CI.html"
          />
          <ProjetCard
            titre="🏫 Garderies de la  Floride"
            description="Analyse spatiale de la densité des garderies par comté avec carte choroplèthe, icônes personnalisées et statistiques démographiques."
            technos={['Python', 'GeoPandas', 'Folium', 'Choroplèthe']}
            couleur="#2196F3"
            lienCarte="/carte_garderies_floride.html"
          />
        </div>
        <h2 style={{ color: 'white', margin: '40px 0 20px' }}>🛠️ Compétences</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {[
            { cat: 'Analyse Spatiale', items: ['GeoPandas', 'Shapely', 'Fiona', 'QGIS'] },
            { cat: 'Visualisation', items: ['Folium', 'Matplotlib', 'Leaflet', 'React'] },
            { cat: 'Programmation', items: ['Python', 'JavaScript', 'HTML/CSS', 'Git'] },
          ].map(s => (
            <div key={s.cat} style={{
              backgroundColor: '#16213e',
              borderRadius: '12px',
              padding: '20px',
              border: '1px solid #333'
            }}>
              <h3 style={{ color: '#ff7043', marginTop: 0 }}>{s.cat}</h3>
              {s.items.map(i => (
                <div key={i} style={{
                  color: '#cccccc',
                  padding: '6px 0',
                  borderBottom: '1px solid #222'
                }}>✓ {i}</div>
              ))}
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default App