import { useState, useEffect } from 'react'
import { FaServer, FaDatabase, FaNetworkWired, FaGlobe, FaLaptop, FaFileCode, FaCheckCircle } from 'react-icons/fa'
import { HiLightBulb, HiCheckCircle } from 'react-icons/hi'
import { useLanguage } from '../contexts/LanguageContext'
import CodeExample from '../components/CodeExample'
import './Chapter.css'

function Chapter7() {
  const { t } = useLanguage()
  const [backendData, setBackendData] = useState([])
  const [loading, setLoading] = useState(false)
  const [newItem, setNewItem] = useState('')

  // Simulated API call
  const fetchData = async () => {
    setLoading(true)
    // Simulate API delay
    setTimeout(() => {
      setBackendData([
        { id: 1, name: 'Élément 1', description: 'Description 1' },
        { id: 2, name: 'Élément 2', description: 'Description 2' },
        { id: 3, name: 'Élément 3', description: 'Description 3' },
      ])
      setLoading(false)
    }, 1000)
  }

  useEffect(() => {
    fetchData()
  }, [])

  const addItem = () => {
    if (newItem.trim()) {
      setBackendData([
        ...backendData,
        {
          id: backendData.length + 1,
          name: newItem,
          description: `Description pour ${newItem}`
        }
      ])
      setNewItem('')
    }
  }

  return (
    <div className="chapter">
      <div className="chapter-header">
        <FaServer className="chapter-title-icon" />
        <h1>{t.chapter.ch7Title}</h1>
        <p>{t.chapter.ch7Subtitle}</p>
      </div>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch7Architecture}
        </h2>
        <p dangerouslySetInnerHTML={{ __html: t.chapter.ch7Important }} />
        <div className="flow-diagram">
          <div className="flow-step">
            <div className="flow-icon-wrapper">
              <FaGlobe className="flow-icon" />
            </div>
            <h4>React</h4>
            <p>Frontend</p>
          </div>
          <div className="flow-arrow">
            <FaNetworkWired />
          </div>
          <div className="flow-step">
            <div className="flow-icon-wrapper">
              <FaServer className="flow-icon" />
            </div>
            <h4>Node.js</h4>
            <p>API REST</p>
          </div>
          <div className="flow-arrow">
            <FaNetworkWired />
          </div>
          <div className="flow-step">
            <div className="flow-icon-wrapper">
              <FaDatabase className="flow-icon" />
            </div>
            <h4>{t.chapter.database}</h4>
            <p>MongoDB/MySQL</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch7WhyNode}
        </h2>
        <p>{t.chapter.ch7WhyNodeDesc}</p>
        <div className="components-grid">
          <div className="component-card">
            <h3>{t.chapter.ch7BackendResponsibilities}</h3>
            <ul>
              <li>{t.chapter.receiveRequests}</li>
              <li>{t.chapter.communicateDatabase}</li>
              <li>Traiter la logique métier</li>
              <li>{t.chapter.returnData}</li>
              <li>{t.chapter.handleAuth}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch7CreatingBackend}
        </h2>
        <p>{t.chapter.ch7ExpressDesc}</p>
        
        <CodeExample
          code={`# 1. Créer le dossier backend
mkdir backend
cd backend

# 2. Initialiser le projet
npm init -y

# 3. Installer les dépendances
npm install express cors

# 4. Créer server.js
const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

app.get('/api/items', (req, res) => {
  res.json([{ id: 1, name: 'Item 1' }]);
});

app.listen(port, () => {
  console.log(\`Serveur sur le port \${port}\`);
});`}
          explanation="Express simplifie la création d'API REST avec Node.js"
        />
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch7WhatIsCORS}
        </h2>
        <p dangerouslySetInnerHTML={{ __html: t.chapter.ch7CORSDesc }} />
        
        <div className="code-comparison">
          <div>
            <h3>{t.chapter.ch7WithoutCORS}</h3>
            <p>{t.chapter.ch7WithoutCORSDesc}</p>
            <CodeExample
              code={`// React (port 3000) → Backend (port 5000)
// ❌ Erreur CORS: Bloqué par le navigateur
fetch('http://localhost:5000/api/data')
  .then(res => res.json())
  .then(data => console.log(data));`}
              explanation="Le navigateur bloque les requêtes entre différents ports"
            />
          </div>
          <div>
            <h3>{t.chapter.ch7WithCORS}</h3>
            <p>{t.chapter.ch7WithCORSDesc}</p>
            <CodeExample
              code={`// Backend (server.js)
const cors = require('cors');
app.use(cors()); // Permet toutes les origines

// Ou configurer spécifiquement
app.use(cors({
  origin: 'http://localhost:3000'
}));`}
              explanation="Le backend permet les requêtes cross-origin"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch7ConnectingMongoDB}
        </h2>
        <p>{t.chapter.ch7MongoDBDesc}</p>
        
        <CodeExample
          code={`const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/maBase")
.then(() => console.log("MongoDB connecté"))
.catch(err => console.log(err));`}
          explanation="L'URL MongoDB est le premier paramètre de mongoose.connect(). Format: 'mongodb://host:port/database'. localhost:27017 est le serveur local, maBase est le nom de la base de données."
          liveResult={
            <div style={{ textAlign: 'left' }}>
              <p style={{ margin: '0.25rem 0', fontSize: '0.9rem' }}>
                <strong>Format de l'URL:</strong><br />
                <code style={{ background: '#1a1a1a', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>mongodb://localhost:27017/maBase</code>
              </p>
              <p style={{ margin: '0.5rem 0', fontSize: '0.85rem', color: '#9ca3af' }}>
                • <code>mongodb://</code> = protocole<br />
                • <code>localhost</code> = serveur (local)<br />
                • <code>27017</code> = port par défaut MongoDB<br />
                • <code>maBase</code> = nom de la base de données
              </p>
            </div>
          }
        />
        
        <div style={{ marginTop: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', color: '#fff' }}>Exemple complet avec schéma et modèle:</h3>
          <CodeExample
            code={`const mongoose = require("mongoose");

// Connexion
mongoose.connect("mongodb://localhost:27017/maBase")
.then(() => console.log("MongoDB connecté"))
.catch(err => console.log(err));

// Définir un schéma
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number
});

// Créer un modèle
const User = mongoose.model("User", userSchema);

// Utiliser le modèle dans une route
app.get("/api/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});`}
            explanation="Exemple complet: connexion, définition du schéma, création du modèle, et utilisation dans une route API."
          />
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch7CallingBackend}
        </h2>
        <p>{t.chapter.ch7CallingDesc}</p>
        
        <CodeExample
          code={`// Fetch (intégré)
fetch('http://localhost:5000/api/items')
  .then(res => res.json())
  .then(data => setData(data));

// Axios (bibliothèque)
import axios from 'axios';
axios.get('http://localhost:5000/api/items')
  .then(res => setData(res.data));`}
          explanation="Fetch est intégré au navigateur. Axios est une bibliothèque avec une API plus simple."
          liveResult={
            <div style={{ textAlign: 'left' }}>
              <p style={{ margin: '0.25rem 0', fontSize: '0.9rem' }}>Requête GET → <code style={{ background: '#1a1a1a', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>/api/items</code></p>
              <p style={{ margin: '0.25rem 0', fontSize: '0.9rem' }}>Réponse: <code style={{ background: '#1a1a1a', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>[{`{"id": 1, "name": "Item 1"}`}]</code></p>
            </div>
          }
        />
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch7CompleteExample}
        </h2>
        
        <div className="live-demo">
          <h4>{t.chapter.simulateBackend}:</h4>
          {loading ? (
            <p>Chargement...</p>
          ) : (
            <div>
              <ul style={{ textAlign: 'left', display: 'inline-block' }}>
                {backendData.map(item => (
                  <li key={item.id}>
                    <strong>{item.name}</strong>: {item.description}
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: '1rem' }}>
                <input
                  type="text"
                  value={newItem}
                  onChange={(e) => setNewItem(e.target.value)}
                  placeholder="Nouvel élément"
                  style={{ padding: '0.5rem', marginRight: '0.5rem' }}
                />
                <button onClick={addItem}>
                  {t.chapter.addItem}
                </button>
              </div>
            </div>
          )}
        </div>

        <CodeExample
          code={`function ItemList() {
  const [items, setItems] = useState([]);
  
  useEffect(() => {
    fetch('/api/items')
      .then(res => res.json())
      .then(data => setItems(data));
  }, []);
  
  return (
    <div>
      {items.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}`}
          explanation="React fait une requête au backend, le backend récupère les données de la base, puis les renvoie à React."
        />
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch7Summary}
        </h2>
        <div className="flow-diagram">
          <div className="flow-step">
            <div className="flow-icon-wrapper">
              <FaLaptop className="flow-icon" />
            </div>
            <h4>1. React</h4>
            <p>Fait une requête HTTP</p>
          </div>
          <div className="flow-arrow">
            <FaNetworkWired />
          </div>
          <div className="flow-step">
            <div className="flow-icon-wrapper">
              <FaServer className="flow-icon" />
            </div>
            <h4>2. Node.js/Express</h4>
            <p>Reçoit et traite la requête</p>
          </div>
          <div className="flow-arrow">
            <FaNetworkWired />
          </div>
          <div className="flow-step">
            <div className="flow-icon-wrapper">
              <FaDatabase className="flow-icon" />
            </div>
            <h4>3. MongoDB</h4>
            <p>Stocke/récupère les données</p>
          </div>
          <div className="flow-arrow">
            <FaNetworkWired />
          </div>
          <div className="flow-step">
            <div className="flow-icon-wrapper">
              <FaFileCode className="flow-icon" />
            </div>
            <h4>4. Réponse</h4>
            <p>Retourne les données à React</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Chapter7
