import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FaRoute, FaLink, FaLock, FaCheckCircle, FaTimesCircle } from 'react-icons/fa'
import { HiLightBulb, HiCheckCircle } from 'react-icons/hi'
import { useLanguage } from '../contexts/LanguageContext'
import CodeExample from '../components/CodeExample'
import './Chapter.css'

function Chapter6() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  return (
    <div className="chapter">
      <div className="chapter-header">
        <FaRoute className="chapter-title-icon" />
        <h1>{t.chapter.ch6Title}</h1>
        <p>{t.chapter.ch6Subtitle}</p>
      </div>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch6WhatIsRouter}
        </h2>
        <p>{t.chapter.ch6RouterDesc}</p>
        <div className="components-grid">
          <div className="component-card">
            <h3>{t.chapter.benefits}</h3>
            <ul>
              <li>Pas de rechargement de page</li>
              <li>Navigation basée sur l'URL</li>
              <li>Support de l'historique du navigateur</li>
              <li>Routes imbriquées</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch6Installation}
        </h2>
        <CodeExample
          code={`npm install react-router-dom`}
          explanation="Installer React Router DOM pour les applications web"
        />
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch6BasicSetup}
        </h2>
        <p>{t.chapter.ch6BasicSetupDesc}</p>
        
        <CodeExample
          code={`// main.jsx
import { BrowserRouter } from 'react-router-dom';

root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// App.jsx
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}`}
          explanation="BrowserRouter fournit le contexte de routage. Routes définit les chemins d'URL et les composants."
          liveResult={
            <div style={{ textAlign: 'left' }}>
              <p style={{ margin: '0.25rem 0' }}>URL: <code style={{ background: '#1a1a1a', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>/</code> → Affiche Home</p>
              <p style={{ margin: '0.25rem 0' }}>URL: <code style={{ background: '#1a1a1a', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>/about</code> → Affiche About</p>
            </div>
          }
        />
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch6NavigationLink}
        </h2>
        <p dangerouslySetInnerHTML={{ __html: t.chapter.ch6LinkDesc }} />
        
        <CodeExample
          code={`import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <Link to="/">Accueil</Link>
      <Link to="/about">À propos</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}`}
          explanation="Link empêche le rechargement de page et met à jour l'URL"
          liveResult={
            <nav style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <a href="#" style={{ color: '#3b82f6', textDecoration: 'none' }}>Accueil</a>
              <a href="#" style={{ color: '#3b82f6', textDecoration: 'none' }}>À propos</a>
              <a href="#" style={{ color: '#3b82f6', textDecoration: 'none' }}>Contact</a>
            </nav>
          }
        />

      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch6NavLink}
        </h2>
        <p dangerouslySetInnerHTML={{ __html: t.chapter.ch6NavLinkDesc }} />
        
        <CodeExample
          code={`import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <NavLink 
        to="/" 
        className={({ isActive }) => isActive ? 'active' : ''}
      >
        Accueil
      </NavLink>
      <NavLink 
        to="/about"
        style={({ isActive }) => ({
          color: isActive ? 'red' : 'blue'
        })}
      >
        À propos
      </NavLink>
    </nav>
  );
}`}
          explanation="NavLink fournit la prop isActive pour styliser les liens actifs"
        />
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch6Programmatic}
        </h2>
        <p dangerouslySetInnerHTML={{ __html: t.chapter.ch6ProgrammaticDesc }} />
        
        <CodeExample
          code={`import { useNavigate } from 'react-router-dom';

function LoginButton() {
  const navigate = useNavigate();
  
  const handleLogin = () => {
    // Effectuer la logique de connexion
    navigate('/dashboard');
  };
  
  const handleGoBack = () => {
    navigate(-1); // Revenir d'une page
  };
  
  return (
    <div>
      <button onClick={handleLogin}>Connexion</button>
      <button onClick={handleGoBack}>Retour</button>
    </div>
  );
}`}
          explanation="useNavigate retourne une fonction pour naviguer programmatiquement"
        />

      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch6URLParams}
        </h2>
        <p>{t.chapter.ch6URLParamsDesc}</p>
        
        <CodeExample
          code={`// Définition de route
<Route path="/user/:userId" element={<UserProfile />} />

// Composant
import { useParams } from 'react-router-dom';

function UserProfile() {
  const { userId } = useParams();
  
  return <h1>ID Utilisateur: {userId}</h1>;
}

// Navigation
<Link to="/user/123">Voir Utilisateur 123</Link>
navigate('/user/456');`}
          explanation="Les paramètres d'URL sont définis avec :paramName et accessibles via useParams"
        />
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch6NestedRoutes}
        </h2>
        <p>{t.chapter.ch6NestedDesc}</p>
        
        <CodeExample
          code={`// App.jsx
import { Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div>
      <Navbar />
      <Outlet /> {/* Les routes enfants s'affichent ici */}
    </div>
  );
}

// Routes
<Route path="/" element={<Layout />}>
  <Route index element={<Home />} />
  <Route path="about" element={<About />} />
  <Route path="contact" element={<Contact />} />
</Route>`}
          explanation="Outlet rend les composants de route enfants. Layout enveloppe toutes les routes enfants."
        />
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch6ProtectedRoutes}
        </h2>
        <p>{t.chapter.ch6ProtectedDesc}</p>
        
        <CodeExample
          code={`import { Navigate, Outlet } from 'react-router-dom';

function ProtectedRoute({ isAuthenticated }) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}

// Utilisation
<Route element={<ProtectedRoute isAuthenticated={isAuth} />}>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/settings" element={<Settings />} />
</Route>`}
          explanation={t.chapter.ch6ProtectedDesc}
        />

        <div className="live-demo">
          <h4>{t.chapter.ch6AuthDemo}:</h4>
          <div className="component-demo">
            <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {t.chapter.status}: {isAuthenticated ? (
                <>
                  <FaCheckCircle style={{ color: '#10b981' }} /> {t.chapter.authenticated}
                </>
              ) : (
                <>
                  <FaTimesCircle style={{ color: '#ef4444' }} /> {t.chapter.notAuthenticated}
                </>
              )}
            </p>
            <button 
              onClick={() => setIsAuthenticated(!isAuthenticated)}
              style={{ marginTop: '1rem' }}
            >
              {isAuthenticated ? t.chapter.logout : t.chapter.login}
            </button>
            {isAuthenticated && (
              <p style={{ marginTop: '1rem', color: 'green' }}>
                {t.chapter.canAccess}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch6CreateBrowserRouter}
        </h2>
        <p>{t.chapter.ch6CreateBrowserRouterDesc}</p>
        
        <CodeExample
          code={`import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}`}
          explanation="createBrowserRouter fournit une façon plus déclarative de définir les routes"
        />
      </section>
    </div>
  )
}

export default Chapter6
