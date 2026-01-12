import { NavLink } from 'react-router-dom'
import { 
  FaHome, 
  FaGlobe, 
  FaCog, 
  FaPuzzlePiece, 
  FaBox, 
  FaAnchor, 
  FaRoute, 
  FaServer,
  FaGraduationCap
} from 'react-icons/fa'
import { useLanguage } from '../contexts/LanguageContext'
import LanguageSwitcher from './LanguageSwitcher'
import './Navbar.css'

function Navbar() {
  const { t } = useLanguage()

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <FaGraduationCap className="brand-icon" />
          <h1>{t.home.title}</h1>
        </div>
        <ul className="navbar-menu">
          <li>
            <NavLink to="/" end>
              <FaHome className="nav-icon" />
              <span>{t.nav.home}</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/chapter1">
              <FaGlobe className="nav-icon" />
              <span>{t.nav.chapter1}</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/chapter2">
              <FaCog className="nav-icon" />
              <span>{t.nav.chapter2}</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/chapter3">
              <FaPuzzlePiece className="nav-icon" />
              <span>{t.nav.chapter3}</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/chapter4">
              <FaBox className="nav-icon" />
              <span>{t.nav.chapter4}</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/chapter5">
              <FaAnchor className="nav-icon" />
              <span>{t.nav.chapter5}</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/chapter6">
              <FaRoute className="nav-icon" />
              <span>{t.nav.chapter6}</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/chapter7">
              <FaServer className="nav-icon" />
              <span>{t.nav.chapter7}</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/exam" className="exam-link">
              <FaGraduationCap className="nav-icon" />
              <span>{t.nav.finalExam}</span>
            </NavLink>
          </li>
          <li>
            <LanguageSwitcher />
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
