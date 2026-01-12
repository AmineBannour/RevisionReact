import { useState } from 'react'
import { FaCog, FaCode, FaFileCode, FaCheckCircle, FaTimesCircle, FaLightbulb } from 'react-icons/fa'
import { HiLightBulb, HiCheckCircle } from 'react-icons/hi'
import { useLanguage } from '../contexts/LanguageContext'
import CodeExample from '../components/CodeExample'
import './Chapter.css'

function Chapter2() {
  const { t } = useLanguage()
  const [selectedTool, setSelectedTool] = useState('vite')

  return (
    <div className="chapter">
      <div className="chapter-header">
        <FaCog className="chapter-title-icon" />
        <h1>{t.chapter.ch2Title}</h1>
        <p>{t.chapter.ch2Subtitle}</p>
      </div>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch2ReactOverview}
        </h2>
        <p dangerouslySetInnerHTML={{ __html: t.chapter.ch2ReactDesc }} />
        <div className="comparison">
          <div className="comparison-card frontend">
            <div className="comparison-icon-wrapper">
              <FaFileCode className="comparison-icon" />
            </div>
            <h3>{t.chapter.ch2Library}</h3>
            <p>{t.chapter.ch2LibraryDesc}</p>
            <ul>
              <li><HiCheckCircle className="list-icon" /> Plus flexible</li>
              <li><HiCheckCircle className="list-icon" /> Vous contrôlez le flux</li>
              <li><HiCheckCircle className="list-icon" /> {t.chapter.example}: React, jQuery</li>
            </ul>
          </div>
          <div className="comparison-card backend">
            <div className="comparison-icon-wrapper">
              <FaCog className="comparison-icon" />
            </div>
            <h3>{t.chapter.ch2Framework}</h3>
            <p>{t.chapter.ch2FrameworkDesc}</p>
            <ul>
              <li><HiCheckCircle className="list-icon" /> Plus structuré</li>
              <li><HiCheckCircle className="list-icon" /> Le framework contrôle le flux</li>
              <li><HiCheckCircle className="list-icon" /> {t.chapter.example}: Angular, Vue</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch2Prerequisites}
        </h2>
        <div className="prerequisites-grid">
          <div className="prerequisite-item">
            <div className="prerequisite-icon-wrapper">
              <FaCode className="prerequisite-icon" />
            </div>
            <h4>Node.js</h4>
            <p>Version 16.x ou supérieure</p>
          </div>
          <div className="prerequisite-item">
            <div className="prerequisite-icon-wrapper">
              <FaCog className="prerequisite-icon" />
            </div>
            <h4>NPM/Yarn</h4>
            <p>Gestionnaire de paquets</p>
          </div>
          <div className="prerequisite-item">
            <div className="prerequisite-icon-wrapper">
              <FaFileCode className="prerequisite-icon" />
            </div>
            <h4>Éditeur de Code</h4>
            <p>VS Code recommandé</p>
          </div>
          <div className="prerequisite-item">
            <div className="prerequisite-icon-wrapper">
              <FaLightbulb className="prerequisite-icon" />
            </div>
            <h4>Connaissances</h4>
            <p>HTML, CSS, JavaScript (ES6+)</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch2CreatingProjects}
        </h2>
        <div className="demo-buttons">
          <button 
            className={selectedTool === 'vite' ? 'active' : ''} 
            onClick={() => setSelectedTool('vite')}
          >
            <FaCode className="button-icon" />
            Vite ⚡
          </button>
          <button 
            className={selectedTool === 'cra' ? 'active' : ''} 
            onClick={() => setSelectedTool('cra')}
          >
            <FaFileCode className="button-icon" />
            Create React App
          </button>
        </div>

        {selectedTool === 'vite' && (
          <div className="demo-content">
            <p>Vite est plus rapide et plus moderne que CRA. Il utilise des modules ES natifs pour un démarrage instantané du serveur.</p>
            <CodeExample
              code={`npm create vite@latest mon-app-react -- --template react
cd mon-app-react
npm install
npm run dev`}
              explanation="Vite démarre instantanément et offre un rechargement ultra-rapide."
            />
          </div>
        )}

        {selectedTool === 'cra' && (
          <div className="demo-content">
            <p>CRA est la méthode traditionnelle pour créer des applications React. Il inclut plus d'outils intégrés mais est plus lent.</p>
            <CodeExample
              code={`npx create-react-app mon-app-react
cd mon-app-react
npm start`}
              explanation="CRA est plus lourd mais inclut plus de fonctionnalités par défaut."
            />
          </div>
        )}
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch2JSXIntro}
        </h2>
        <p>{t.chapter.ch2JSXDesc}</p>
        
        <CodeExample
          code={`// Exemple JSX
function Welcome() {
  const name = "React";
  return (
    <div className="welcome">
      <h1>Bonjour, {name}!</h1>
      <p>Ceci est la syntaxe JSX.</p>
    </div>
  );
}`}
          explanation="JSX ressemble à HTML mais c'est en fait JavaScript. Remarquez className au lieu de class, et les accolades pour les expressions JavaScript."
          liveResult={
            <div>
              <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>Bonjour, React!</h1>
              <p style={{ margin: 0 }}>Ceci est la syntaxe JSX.</p>
            </div>
          }
        />

        <p style={{ marginTop: '1rem', color: '#9ca3af', fontSize: '0.9rem' }}>
          <strong>Différences principales:</strong> <code>class</code> → <code>className</code>, <code>for</code> → <code>htmlFor</code>, <code>onclick</code> → <code>onClick</code>
        </p>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch2JSXToJS}
        </h2>
        <p>{t.chapter.ch2JSXToJSDesc}</p>
        <CodeExample
          code={`// JSX
const element = <h1 className="title">Bonjour le Monde</h1>;

// Transpilé en JavaScript
const element = React.createElement(
  'h1',
  { className: 'title' },
  'Bonjour le Monde'
);`}
          explanation="Babel transpile JSX en appels React.createElement(). C'est ce qui s'exécute réellement dans le navigateur."
          liveResult={<h1 style={{ margin: 0, fontSize: '1.25rem' }}>Bonjour le Monde</h1>}
        />
      </section>
    </div>
  )
}

export default Chapter2
