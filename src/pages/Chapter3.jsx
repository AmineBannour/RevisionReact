import { useState } from 'react'
import { FaPuzzlePiece, FaCheckCircle, FaTimesCircle, FaInfoCircle, FaCode } from 'react-icons/fa'
import { HiLightBulb, HiCheckCircle } from 'react-icons/hi'
import { useLanguage } from '../contexts/LanguageContext'
import CodeExample from '../components/CodeExample'
import './Chapter.css'

function Chapter3() {
  const { t } = useLanguage()
  const [count, setCount] = useState(0)
  const [name, setName] = useState('React')
  const items = ['Pomme', 'Banane', 'Cerise']
  const [showConditional, setShowConditional] = useState(true)

  return (
    <div className="chapter">
      <div className="chapter-header">
        <FaPuzzlePiece className="chapter-title-icon" />
        <h1>{t.chapter.ch3Title}</h1>
        <p>{t.chapter.ch3Subtitle}</p>
      </div>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch3IntroComponents}
        </h2>
        <p>{t.chapter.ch3IntroComponentsDesc}</p>
        <div className="components-grid">
          <div className="component-card">
            <div className="component-icon-wrapper">
              <HiCheckCircle className="component-icon" />
            </div>
            <h3>{t.chapter.ch3Reusability}</h3>
          </div>
          <div className="component-card">
            <div className="component-icon-wrapper">
              <HiCheckCircle className="component-icon" />
            </div>
            <h3>{t.chapter.ch3Modularity}</h3>
          </div>
        </div>
        <p style={{ marginTop: '1rem', color: '#9ca3af', fontSize: '0.9rem' }}>
          <strong>{t.chapter.ch3ComponentsBuildingBlocks}</strong>
        </p>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch3CreatingComponentsTypes}
        </h2>
        <div className="comparison-table">
          <table>
            <thead>
              <tr>
                <th>{t.chapter.ch3FunctionalComponent}</th>
                <th>{t.chapter.ch3ClassComponent}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{t.chapter.ch3FunctionalBased}</td>
                <td>{t.chapter.ch3ClassBased}</td>
              </tr>
              <tr>
                <td>{t.chapter.ch3FunctionalSimple}</td>
                <td>{t.chapter.ch3ClassHeavy}</td>
              </tr>
              <tr>
                <td>{t.chapter.ch3FunctionalHooks}</td>
                <td>{t.chapter.ch3ClassState}</td>
              </tr>
              <tr>
                <td>{t.chapter.ch3FunctionalModern}</td>
                <td>{t.chapter.ch3ClassOld}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: '1rem', color: '#3b82f6', fontSize: '0.9rem', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FaInfoCircle /> {t.chapter.ch3TodayStandard}
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
          <div>
            <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaCode /> {t.chapter.example} {t.chapter.ch3FunctionalComponent.toLowerCase()}</h3>
            <CodeExample
              code={`function App() {
  return <h1>Bonjour LFIG 2</h1>;
}

export default App;`}
              explanation="Composant fonctionnel simple et moderne"
              liveResult={<h1 style={{ margin: 0, fontSize: '1.25rem' }}>Bonjour LFIG 2</h1>}
            />
          </div>
          <div>
            <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaCode /> {t.chapter.example} {t.chapter.ch3ClassComponent.toLowerCase()}</h3>
            <CodeExample
              code={`class App extends Component {
  render() {
    return <h1>Bonjour LFIG 2</h1>;
  }
}`}
              explanation="Composant de classe (ancienne méthode)"
              liveResult={<h1 style={{ margin: 0, fontSize: '1.25rem' }}>Bonjour LFIG 2</h1>}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch3AppCreationSteps}
        </h2>
        
        <div className="rule-item">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaPuzzlePiece /> {t.chapter.ch3Step1}</h3>
          <p>{t.chapter.ch3Step1Desc}</p>
          <CodeExample
            code={`import { StrictMode } from "react";
import { createRoot } from "react-dom/client";`}
            explanation="StrictMode détecte les erreurs pendant le développement. createRoot active le mode concurrent (performance)."
          />
        </div>

        <div className="rule-item">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaPuzzlePiece /> {t.chapter.ch3Step2}</h3>
          <p>{t.chapter.ch3Step2Desc}</p>
          <CodeExample
            code={`const element = document.getElementById("root");`}
            explanation="Le <div id='root'></div> se trouve dans index.html"
          />
        </div>

        <div className="rule-item">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaPuzzlePiece /> {t.chapter.ch3Step3}</h3>
          <CodeExample
            code={`const root = createRoot(element);`}
            explanation="Création de la racine React pour le rendu"
          />
        </div>

        <div className="rule-item">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaPuzzlePiece /> {t.chapter.ch3Step4}</h3>
          <CodeExample
            code={`function App() {
  return <h1>Bonjour LFIG 2</h1>;
}`}
            explanation="Création du composant principal App"
            liveResult={<h1 style={{ margin: 0, fontSize: '1.25rem' }}>Bonjour LFIG 2</h1>}
          />
        </div>

        <div className="rule-item">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaPuzzlePiece /> {t.chapter.ch3Step5}</h3>
          <CodeExample
            code={`root.render(
  <StrictMode>
    <App />
  </StrictMode>
);`}
            explanation="Affichage du composant App dans la racine avec StrictMode"
            liveResult={<h1 style={{ margin: 0, fontSize: '1.25rem' }}>Bonjour LFIG 2</h1>}
          />
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch3WhatIsJSX}
        </h2>
        <p>{t.chapter.ch3JSXDesc}</p>
        <CodeExample
          code={`// Ceci est JSX
function Welcome() {
  return <h1>Bonjour, le Monde!</h1>;
}`}
          explanation="JSX ressemble à HTML mais c'est en fait JavaScript. React le convertit en appels de fonction JavaScript."
          liveResult={<h1 style={{ margin: 0, fontSize: '1.5rem' }}>Bonjour, le Monde!</h1>}
        />
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch3CreatingComponents}
        </h2>
        <p>{t.chapter.ch3ComponentsDesc}</p>
        
        <div className="demo-buttons">
          <button onClick={() => setCount(count + 1)}>Incrémenter le Compteur</button>
        </div>

        <CodeExample
          code={`// Composant Fonctionnel (Méthode moderne)
function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Compte: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Incrémenter
      </button>
    </div>
  );
}

// Utilisation
<Counter />`}
          explanation="Les composants fonctionnels sont plus simples et recommandés. Ils utilisent des hooks pour la gestion de l'état."
        />

        <div className="live-demo">
          <h4>{t.chapter.liveExample}:</h4>
          <div className="component-demo">
            <p>Compte: <strong>{count}</strong></p>
            <button onClick={() => setCount(count + 1)}>Cliquez-moi!</button>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch3JSXRules}
        </h2>
        
        <div className="rule-item">
          <h3>{t.chapter.ch3Rule1}</h3>
          <p>{t.chapter.ch3Rule1Desc}</p>
          <CodeExample
            code={`return (
  <div>
    <h1>Titre</h1>
    <p>Paragraphe</p>
  </div>
);`}
            explanation="Envelopper dans une div ou utiliser React Fragment (<>...</>)"
            liveResult={
              <div>
                <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>Titre</h1>
                <p style={{ margin: 0 }}>Paragraphe</p>
              </div>
            }
          />
        </div>

        <div className="rule-item">
          <h3>{t.chapter.ch3Rule2}</h3>
          <p>{t.chapter.ch3Rule2Desc}</p>
          <p style={{ marginTop: '0.5rem', color: '#9ca3af', fontSize: '0.9rem' }}>
            <code>class</code> → <code>className</code>, <code>for</code> → <code>htmlFor</code>, <code>onclick</code> → <code>onClick</code>
          </p>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch3Variables}
        </h2>
        <p>{t.chapter.ch3VariablesDesc}</p>
        
        <div className="live-demo">
          <h4>{t.chapter.tryIt}:</h4>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            placeholder="Entrez votre nom"
            style={{ padding: '0.5rem', margin: '0.5rem 0', width: '200px' }}
          />
          <p>Bonjour, <strong>{name}</strong>!</p>
        </div>

        <CodeExample
          code={`function Greeting() {
  const name = "React";
  const age = 10;
  const isActive = true;
  
  return (
    <div>
      <h1>Bonjour, {name}!</h1>
      <p>Âge: {age}</p>
      <p>Statut: {isActive ? 'Actif' : 'Inactif'}</p>
      <p>L'année prochaine: {age + 1}</p>
    </div>
  );
}`}
          explanation="Toute expression JavaScript valide peut être utilisée à l'intérieur des accolades"
          liveResult={
            <div>
              <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>Bonjour, React!</h1>
              <p style={{ margin: '0.25rem 0' }}>Âge: 10</p>
              <p style={{ margin: '0.25rem 0' }}>Statut: Actif</p>
              <p style={{ margin: '0.25rem 0' }}>L'année prochaine: 11</p>
            </div>
          }
        />
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch3RenderingLists}
        </h2>
        <p>{t.chapter.ch3ListsDesc}</p>
        
        <div className="live-demo">
          <h4>{t.chapter.liveExample}:</h4>
          <ul style={{ textAlign: 'left', display: 'inline-block' }}>
            {items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <CodeExample
          code={`function ItemList() {
  const items = ['Pomme', 'Banane', 'Cerise'];
  
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

// Mieux: Utiliser des ID uniques comme clés
const items = [
  { id: 1, name: 'Pomme' },
  { id: 2, name: 'Banane' }
];

{items.map(item => (
  <li key={item.id}>{item.name}</li>
))}`}
          explanation="Les clés aident React à identifier quels éléments ont changé. Utilisez des identifiants stables et uniques lorsque c'est possible."
          liveResult={
            <ul style={{ textAlign: 'left', margin: 0, paddingLeft: '1.5rem' }}>
              <li>Pomme</li>
              <li>Banane</li>
              <li>Cerise</li>
            </ul>
          }
        />
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch3Conditional}
        </h2>
        <p>{t.chapter.ch3ConditionalDesc}</p>
        
        <div className="demo-buttons">
          <button onClick={() => setShowConditional(!showConditional)}>
            Basculer la Visibilité
          </button>
        </div>

        <div className="live-demo">
          <h4>{t.chapter.liveExample}:</h4>
          {showConditional && (
            <div style={{ padding: '1rem', background: '#1e1e1e', border: '1px solid #333', borderRadius: '5px', color: '#e0e0e0' }}>
              <p>Ce contenu est rendu conditionnellement!</p>
            </div>
          )}
        </div>

        <CodeExample
          code={`// Opérateur ternaire
{isLoggedIn ? <h1>Bon retour!</h1> : <h1>Veuillez vous connecter.</h1>}

// Logique AND
{isLoggedIn && <h1>Bon retour!</h1>}`}
          explanation="Utilisez l'opérateur ternaire pour deux options, && pour afficher conditionnellement."
          liveResult={
            <div>
              <h1 style={{ margin: '0.5rem 0', fontSize: '1.25rem' }}>Bon retour!</h1>
              <p style={{ margin: '0.5rem 0', fontSize: '0.9rem', color: '#9ca3af' }}>Si isLoggedIn = false:</p>
              <h1 style={{ margin: '0.5rem 0', fontSize: '1.25rem' }}>Veuillez vous connecter.</h1>
            </div>
          }
        />
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch3Keys}
        </h2>
        <p>{t.chapter.ch3KeysDesc}</p>
        <div className="key-rules">
          <div className="key-rule">
            <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaCheckCircle style={{ color: '#10b981' }} /> {t.chapter.doKeys}:</strong>
            <ul>
              <li>Utiliser des identifiants stables et uniques</li>
              <li>Utiliser des ID de vos données</li>
              <li>Garder les clés cohérentes</li>
            </ul>
          </div>
          <div className="key-rule">
            <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaTimesCircle style={{ color: '#ef4444' }} /> {t.chapter.dontKeys}:</strong>
            <ul>
              <li>Utiliser l'index du tableau comme clé (si la liste peut être réordonnée)</li>
              <li>Générer des clés aléatoirement</li>
              <li>Utiliser des clés qui changent</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Chapter3
