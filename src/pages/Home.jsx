import { Link } from 'react-router-dom'
import { 
  FaGlobe, 
  FaCog, 
  FaPuzzlePiece, 
  FaBox, 
  FaAnchor, 
  FaRoute, 
  FaServer,
  FaGraduationCap,
  FaCode,
  FaBook,
  FaTrophy,
  FaHandsHelping
} from 'react-icons/fa'
import { 
  HiLightBulb,
  HiAcademicCap,
  HiRefresh
} from 'react-icons/hi'
import { useLanguage } from '../contexts/LanguageContext'
import './Home.css'

function Home() {
  const { t } = useLanguage()
  const chapters = [
    { num: 1, title: t.home.chapter1Title, path: '/chapter1', color: '#667eea', icon: FaGlobe },
    { num: 2, title: t.home.chapter2Title, path: '/chapter2', color: '#764ba2', icon: FaCog },
    { num: 3, title: t.home.chapter3Title, path: '/chapter3', color: '#f093fb', icon: FaPuzzlePiece },
    { num: 4, title: t.home.chapter4Title, path: '/chapter4', color: '#4facfe', icon: FaBox },
    { num: 5, title: t.home.chapter5Title, path: '/chapter5', color: '#43e97b', icon: FaAnchor },
    { num: 6, title: t.home.chapter6Title, path: '/chapter6', color: '#fa709a', icon: FaRoute },
    { num: 7, title: t.home.chapter7Title, path: '/chapter7', color: '#fee140', icon: FaServer },
  ]

  return (
    <div className="home">
      <div className="hero">
        <div className="hero-icon-wrapper">
          <HiAcademicCap className="hero-icon" />
        </div>
        <h1>{t.home.title}</h1>
        <p>{t.home.subtitle}</p>
        <div className="hero-buttons">
          <Link to="/exam" className="btn btn-primary">
            <FaGraduationCap className="btn-icon" />
            <span>{t.home.takeExam}</span>
          </Link>
          <Link to="/chapter1" className="btn btn-secondary">
            <FaBook className="btn-icon" />
            <span>{t.home.startLearning}</span>
          </Link>
        </div>
      </div>

      <div className="chapters-grid">
        {chapters.map(chapter => {
          const IconComponent = chapter.icon
          return (
            <Link key={chapter.num} to={chapter.path} className="chapter-card">
              <div className="chapter-icon-wrapper">
                <IconComponent className="chapter-icon" />
              </div>
              <div className="chapter-content">
                <span className="chapter-number">Chapitre {chapter.num}</span>
                <h3>{chapter.title}</h3>
                <p>{t.home.clickToExplore}</p>
              </div>
            </Link>
          )
        })}
      </div>

      <div className="features">
        <h2>
          <HiLightBulb className="section-icon" />
          {t.home.whatYoullLearn}
        </h2>
        <div className="features-grid">
          <div className="feature">
            <div className="feature-icon-wrapper">
              <FaCode className="feature-icon" />
            </div>
            <h3>{t.home.liveCodeExamples}</h3>
            <p>{t.home.liveCodeDesc}</p>
          </div>
          <div className="feature">
            <div className="feature-icon-wrapper">
              <FaBook className="feature-icon" />
            </div>
            <h3>{t.home.stepByStep}</h3>
            <p>{t.home.stepByStepDesc}</p>
          </div>
          <div className="feature">
            <div className="feature-icon-wrapper">
              <FaTrophy className="feature-icon" />
            </div>
            <h3>{t.home.finalExam}</h3>
            <p>{t.home.finalExamDesc}</p>
          </div>
          <div className="feature">
            <div className="feature-icon-wrapper">
              <FaHandsHelping className="feature-icon" />
            </div>
            <h3>{t.home.interactivePractice}</h3>
            <p>{t.home.interactivePracticeDesc}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
