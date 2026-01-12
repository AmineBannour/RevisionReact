import { useState } from 'react'
import { FaGlobe, FaServer, FaNetworkWired, FaLaptop, FaDatabase, FaFileCode, FaCode, FaPalette } from 'react-icons/fa'
import { HiLightBulb, HiCheckCircle, HiXCircle } from 'react-icons/hi'
import { useLanguage } from '../contexts/LanguageContext'
import CodeExample from '../components/CodeExample'
import './Chapter.css'

function Chapter1() {
  const { t } = useLanguage()
  const [showStatic, setShowStatic] = useState(true)
  const [showDynamic, setShowDynamic] = useState(false)

  return (
    <div className="chapter">
      <div className="chapter-header">
        <FaGlobe className="chapter-title-icon" />
        <h1>{t.chapter.ch1Title}</h1>
        <p>{t.chapter.ch1Subtitle}</p>
      </div>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch1WebComponents}
        </h2>
        <p>{t.chapter.ch1WebComponentsDesc}</p>
        <div className="components-grid">
          <div className="component-card">
            <div className="component-icon-wrapper">
              <FaGlobe className="component-icon" />
            </div>
            <h3>{t.chapter.ch1WebBrowser}</h3>
            <p>{t.chapter.ch1WebBrowserDesc}</p>
            <ul>
              <li><HiCheckCircle className="list-icon" /> Chrome, Firefox, Edge, Safari</li>
              <li><HiCheckCircle className="list-icon" /> Interprète HTML, CSS, JavaScript</li>
              <li><HiCheckCircle className="list-icon" /> Affiche les pages web</li>
            </ul>
          </div>
          <div className="component-card">
            <div className="component-icon-wrapper">
              <FaServer className="component-icon" />
            </div>
            <h3>{t.chapter.ch1WebServer}</h3>
            <p>{t.chapter.ch1WebServerDesc}</p>
            <ul>
              <li><HiCheckCircle className="list-icon" /> Apache, Nginx, IIS</li>
              <li><HiCheckCircle className="list-icon" /> Traite les requêtes HTTP</li>
              <li><HiCheckCircle className="list-icon" /> Sert les pages web et ressources</li>
            </ul>
          </div>
          <div className="component-card">
            <div className="component-icon-wrapper">
              <FaNetworkWired className="component-icon" />
            </div>
            <h3>{t.chapter.ch1Protocols}</h3>
            <p>{t.chapter.ch1ProtocolsDesc}</p>
            <ul>
              <li><HiCheckCircle className="list-icon" /> HTTP/HTTPS</li>
              <li><HiCheckCircle className="list-icon" /> TCP/IP</li>
              <li><HiCheckCircle className="list-icon" /> Permet la communication client-serveur</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch1StaticDynamic}
        </h2>
        <div className="demo-container">
          <div className="demo-buttons">
            <button 
              className={showStatic ? 'active' : ''} 
              onClick={() => { setShowStatic(true); setShowDynamic(false) }}
            >
              <FaFileCode className="button-icon" />
              {t.chapter.staticPageExample}
            </button>
            <button 
              className={showDynamic ? 'active' : ''} 
              onClick={() => { setShowStatic(false); setShowDynamic(true) }}
            >
              <FaCode className="button-icon" />
              {t.chapter.dynamicPageExample}
            </button>
          </div>
          
          {showStatic && (
            <div className="demo-content">
              <p>{t.chapter.ch1StaticDesc}</p>
            </div>
          )}

          {showDynamic && (
            <div className="demo-content">
              <p>{t.chapter.ch1DynamicDesc}</p>
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch1FrontendBackend}
        </h2>
        <div className="comparison">
          <div className="comparison-card frontend">
            <div className="comparison-icon-wrapper">
              <FaPalette className="comparison-icon" />
            </div>
            <h3>{t.chapter.ch1Frontend}</h3>
            <p>{t.chapter.codeRunsBrowser}</p>
            <ul>
              <li><strong>HTML:</strong> Structure de la page</li>
              <li><strong>CSS:</strong> Design et style</li>
              <li><strong>JavaScript:</strong> Interactivité</li>
            </ul>
            <div className="tech-stack">
              <span>React</span>
              <span>Vue</span>
              <span>Angular</span>
            </div>
          </div>
          <div className="comparison-card backend">
            <div className="comparison-icon-wrapper">
              <FaServer className="comparison-icon" />
            </div>
            <h3>{t.chapter.ch1Backend}</h3>
            <p>{t.chapter.codeRunsServer}</p>
            <ul>
              <li><strong>Node.js:</strong> Runtime JavaScript</li>
              <li><strong>Express:</strong> Framework web</li>
              <li><strong>Base de données:</strong> Stockage de données</li>
            </ul>
            <div className="tech-stack">
              <span>Node.js</span>
              <span>PHP</span>
              <span>Python</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch1HowWebWorks}
        </h2>
        <div className="flow-diagram">
          <div className="flow-step">
            <div className="flow-icon-wrapper">
              <FaLaptop className="flow-icon" />
            </div>
            <h4>{t.chapter.user}</h4>
            <p>{t.chapter.opensBrowser}</p>
          </div>
          <div className="flow-arrow">
            <FaNetworkWired />
          </div>
          <div className="flow-step">
            <div className="flow-icon-wrapper">
              <FaGlobe className="flow-icon" />
            </div>
            <h4>{t.chapter.browser}</h4>
            <p>{t.chapter.sendsRequest}</p>
          </div>
          <div className="flow-arrow">
            <FaNetworkWired />
          </div>
          <div className="flow-step">
            <div className="flow-icon-wrapper">
              <FaServer className="flow-icon" />
            </div>
            <h4>{t.chapter.server}</h4>
            <p>{t.chapter.processesRequest}</p>
          </div>
          <div className="flow-arrow">
            <FaNetworkWired />
          </div>
          <div className="flow-step">
            <div className="flow-icon-wrapper">
              <FaDatabase className="flow-icon" />
            </div>
            <h4>{t.chapter.database}</h4>
            <p>{t.chapter.retrievesData}</p>
          </div>
          <div className="flow-arrow">
            <FaNetworkWired />
          </div>
          <div className="flow-step">
            <div className="flow-icon-wrapper">
              <FaFileCode className="flow-icon" />
            </div>
            <h4>{t.chapter.response}</h4>
            <p>{t.chapter.sendsBack}</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Chapter1
