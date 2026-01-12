import { FaGlobe } from 'react-icons/fa'
import { useLanguage } from '../contexts/LanguageContext'
import './LanguageSwitcher.css'

function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  const toggleLanguage = () => {
    setLanguage(language === 'fr' ? 'en' : 'fr')
  }

  return (
    <button className="language-switcher" onClick={toggleLanguage} title={language === 'fr' ? 'Switch to English' : 'Passer en Français'}>
      <FaGlobe className="language-icon" />
      <span className="language-text">{language === 'fr' ? 'FR' : 'EN'}</span>
    </button>
  )
}

export default LanguageSwitcher

