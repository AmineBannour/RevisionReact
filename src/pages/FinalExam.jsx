import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaGraduationCap, FaCheckCircle, FaTimesCircle, FaRedo, FaHome, FaQuestionCircle } from 'react-icons/fa'
import { HiCheckCircle, HiXCircle } from 'react-icons/hi'
import { useLanguage } from '../contexts/LanguageContext'
import './FinalExam.css'

function FinalExam() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [score, setScore] = useState(null)
  const [showResults, setShowResults] = useState(false)

  const questions = [
    {
      id: 1,
      chapter: 'Chapitre 1',
      question: 'Quels sont les trois composants principaux du web?',
      options: [
        'Navigateur, Serveur, Base de données',
        'Navigateur, Serveur, Protocoles de Communication',
        'HTML, CSS, JavaScript',
        'Frontend, Backend, API'
      ],
      correct: 1,
      explanation: 'Les trois composants principaux sont le Navigateur Web, le Serveur Web et les Protocoles de Communication (comme HTTP/TCP-IP).'
    },
    {
      id: 2,
      chapter: 'Chapitre 1',
      question: 'Quelle est la différence entre les pages statiques et dynamiques?',
      options: [
        'Les pages statiques utilisent JavaScript, les pages dynamiques utilisent HTML',
        'Les pages statiques sont des HTML pré-écrits, les pages dynamiques sont générées à la volée',
        'Les pages statiques sont plus rapides, les pages dynamiques sont plus lentes',
        'Il n\'y a pas de différence'
      ],
      correct: 1,
      explanation: 'Les pages statiques sont des fichiers HTML pré-écrits qui ne changent pas, tandis que les pages dynamiques sont générées selon les requêtes utilisateur, les requêtes de base de données ou les entrées utilisateur.'
    },
    {
      id: 3,
      chapter: 'Chapitre 2',
      question: 'Qu\'est-ce que JSX?',
      options: [
        'Un framework JavaScript',
        'Une extension de syntaxe qui permet d\'écrire du code similaire à HTML en JavaScript',
        'Un préprocesseur CSS',
        'Un langage de requête de base de données'
      ],
      correct: 1,
      explanation: 'JSX (JavaScript XML) est une extension de syntaxe qui permet d\'écrire du code similaire à HTML en JavaScript. Il est transpilé en appels React.createElement().'
    },
    {
      id: 4,
      chapter: 'Chapitre 2',
      question: 'Quel attribut HTML devient "className" en JSX?',
      options: ['class', 'id', 'for', 'style'],
      correct: 0,
      explanation: 'En JSX, les attributs HTML sont convertis en camelCase. "class" devient "className", "for" devient "htmlFor".'
    },
    {
      id: 5,
      chapter: 'Chapitre 3',
      question: 'Qu\'est-ce qu\'un composant React?',
      options: [
        'Une fonction ou classe JavaScript qui retourne du JSX',
        'Un fichier CSS',
        'Une table de base de données',
        'Un point de terminaison API'
      ],
      correct: 0,
      explanation: 'Un composant React est une fonction ou classe JavaScript qui retourne du JSX. Les composants sont les éléments de base des applications React.'
    },
    {
      id: 6,
      chapter: 'Chapitre 3',
      question: 'Quelle est la bonne façon de rendre une liste dans React?',
      options: [
        'Utiliser une boucle for',
        'Utiliser map() avec une prop key',
        'Utiliser forEach()',
        'Utiliser une boucle while'
      ],
      correct: 1,
      explanation: 'Utilisez la méthode map() pour rendre les listes, et fournissez toujours une prop key unique pour aider React à identifier quels éléments ont changé.'
    },
    {
      id: 7,
      chapter: 'Chapitre 4',
      question: 'Que sont les props dans React?',
      options: [
        'Des fonctions qui modifient l\'état',
        'Des propriétés en lecture seule passées du parent aux composants enfants',
        'Des styles CSS',
        'Des requêtes de base de données'
      ],
      correct: 1,
      explanation: 'Les props (propriétés) sont des données en lecture seule passées des composants parents aux composants enfants. Elles ne peuvent pas être modifiées par le composant enfant.'
    },
    {
      id: 8,
      chapter: 'Chapitre 4',
      question: 'Pouvez-vous modifier les props à l\'intérieur d\'un composant?',
      options: [
        'Oui, toujours',
        'Non, les props sont en lecture seule',
        'Seulement dans les composants de classe',
        'Seulement avec useState'
      ],
      correct: 1,
      explanation: 'Les props sont immuables (en lecture seule). Si vous devez changer une valeur, utilisez state à la place.'
    },
    {
      id: 9,
      chapter: 'Chapitre 5',
      question: 'Que retourne useState?',
      options: [
        'Une seule valeur',
        'Un tableau avec [state, setState]',
        'Une fonction',
        'Un objet'
      ],
      correct: 1,
      explanation: 'useState retourne un tableau avec deux éléments: la valeur d\'état actuelle et une fonction pour la mettre à jour: [state, setState].'
    },
    {
      id: 10,
      chapter: 'Chapitre 5',
      question: 'Quand useEffect s\'exécute-t-il?',
      options: [
        'Avant le rendu',
        'Après le rendu',
        'Pendant le rendu',
        'Jamais'
      ],
      correct: 1,
      explanation: 'useEffect s\'exécute après que le composant a été rendu. Vous pouvez contrôler quand il s\'exécute en utilisant le tableau de dépendances.'
    },
    {
      id: 11,
      chapter: 'Chapitre 5',
      question: 'Quel est le but du tableau de dépendances dans useEffect?',
      options: [
        'Pour importer des dépendances',
        'Pour contrôler quand l\'effet s\'exécute',
        'Pour exporter des données',
        'Pour styliser les composants'
      ],
      correct: 1,
      explanation: 'Le tableau de dépendances contrôle quand useEffect s\'exécute. Un tableau vide [] signifie s\'exécuter une fois au montage, pas de tableau signifie s\'exécuter après chaque rendu.'
    },
    {
      id: 12,
      chapter: 'Chapitre 6',
      question: 'À quoi sert React Router?',
      options: [
        'Requêtes de base de données',
        'Gestion d\'état',
        'Navigation et routage dans les applications React',
        'Stylisation des composants'
      ],
      correct: 2,
      explanation: 'React Router permet la navigation et le routage dans les applications React, permettant la navigation Single Page Application (SPA) sans rechargement de page.'
    },
    {
      id: 13,
      chapter: 'Chapitre 6',
      question: 'Comment naviguer programmatiquement dans React Router?',
      options: [
        'En utilisant window.location',
        'En utilisant le hook useNavigate',
        'En utilisant useState',
        'En utilisant useEffect'
      ],
      correct: 1,
      explanation: 'Le hook useNavigate retourne une fonction qui permet la navigation programmée: const navigate = useNavigate(); navigate(\'/path\');'
    },
    {
      id: 14,
      chapter: 'Chapitre 6',
      question: 'Quel est le but du composant Outlet?',
      options: [
        'Pour styliser les composants',
        'Pour rendre les composants de route enfants',
        'Pour gérer les formulaires',
        'Pour gérer l\'état'
      ],
      correct: 1,
      explanation: 'Outlet est utilisé dans les routes imbriquées pour rendre les composants de route enfants. Il agit comme un espace réservé pour les routes enfants.'
    },
    {
      id: 15,
      chapter: 'Chapitre 7',
      question: 'React peut-il communiquer directement avec une base de données?',
      options: [
        'Oui, toujours',
        'Non, React a besoin d\'un backend (Node.js)',
        'Seulement avec MongoDB',
        'Seulement avec MySQL'
      ],
      correct: 1,
      explanation: 'React ne parle jamais directement à la base de données. Vous avez besoin d\'un backend (comme Node.js/Express) qui agit comme un pont entre React et la base de données.'
    },
    {
      id: 16,
      chapter: 'Chapitre 7',
      question: 'À quoi sert CORS?',
      options: [
        'Requêtes de base de données',
        'Permettre les requêtes cross-origin entre différents ports',
        'Gestion d\'état',
        'Stylisation'
      ],
      correct: 1,
      explanation: 'CORS (Cross-Origin Resource Sharing) permet au frontend React (port 3000) de faire des requêtes au backend Node.js (port 5000).'
    },
    {
      id: 17,
      chapter: 'Chapitre 7',
      question: 'Qu\'est-ce que Mongoose?',
      options: [
        'Une bibliothèque React',
        'Un ODM (Object Document Mapper) pour MongoDB',
        'Un framework CSS',
        'Une bibliothèque de routage'
      ],
      correct: 1,
      explanation: 'Mongoose est une bibliothèque ODM pour Node.js qui simplifie le travail avec MongoDB en fournissant une solution basée sur les schémas.'
    },
    {
      id: 18,
      chapter: 'Tous les Chapitres',
      question: 'Quel est l\'ordre correct du flux de données dans une application React + Node.js + Base de données?',
      options: [
        'Base de données → Node.js → React',
        'React → Node.js → Base de données → Node.js → React',
        'React → Base de données → Node.js',
        'Node.js → React → Base de données'
      ],
      correct: 1,
      explanation: 'React envoie une requête à Node.js, Node.js interroge la base de données, la base de données retourne les données à Node.js, Node.js envoie la réponse à React.'
    },
    {
      id: 19,
      chapter: 'Chapitre 3',
      question: 'Qu\'est-ce que le rendu conditionnel?',
      options: [
        'Rendre des composants selon des conditions',
        'Styliser des composants',
        'Requêtes de base de données',
        'Appels API'
      ],
      correct: 0,
      explanation: 'Le rendu conditionnel signifie afficher différentes interfaces utilisateur selon certaines conditions, en utilisant if/else, l\'opérateur ternaire ou logique AND (&&).'
    },
    {
      id: 20,
      chapter: 'Chapitre 5',
      question: 'Quel est le but de useMemo?',
      options: [
        'Pour gérer l\'état',
        'Pour mémoriser des calculs coûteux',
        'Pour gérer les effets secondaires',
        'Pour naviguer entre les pages'
      ],
      correct: 1,
      explanation: 'useMemo mémorise (met en cache) les calculs coûteux afin qu\'ils ne s\'exécutent que lorsque les dépendances changent, améliorant ainsi les performances.'
    }
  ]

  const handleAnswer = (answerIndex) => {
    setAnswers({
      ...answers,
      [currentQuestion]: answerIndex
    })
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      calculateScore()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const calculateScore = () => {
    let correct = 0
    questions.forEach((q, index) => {
      if (answers[index] === q.correct) {
        correct++
      }
    })
    const percentage = Math.round((correct / questions.length) * 100)
    setScore({ correct, total: questions.length, percentage })
    setShowResults(true)
  }

  const resetExam = () => {
    setCurrentQuestion(0)
    setAnswers({})
    setScore(null)
    setShowResults(false)
  }

  if (showResults) {
    return (
      <div className="exam">
      <div className="exam-header">
        <FaGraduationCap className="exam-header-icon" />
        <h1>{t.exam.results}</h1>
      </div>
        <div className="results-container">
          <div className={`results-card ${score.percentage >= 70 ? 'pass' : 'fail'}`}>
            <h2>{t.exam.yourScore}</h2>
            <div className="score-circle">
              <span className="score-number">{score.percentage}%</span>
            </div>
            <p className="score-details">
              {score.correct} {t.exam.outOf} {score.total} {t.exam.correct}
            </p>
            {score.percentage >= 70 ? (
              <p className="pass-message">
                <FaCheckCircle className="result-icon" />
                {t.exam.congratulations}
              </p>
            ) : (
              <p className="fail-message">
                <FaTimesCircle className="result-icon" />
                {t.exam.keepStudying}
              </p>
            )}
          </div>

          <div className="answers-review">
            <h3>
              <FaQuestionCircle className="review-icon" />
              {t.exam.reviewAnswers}
            </h3>
            {questions.map((q, index) => {
              const userAnswer = answers[index]
              const isCorrect = userAnswer === q.correct
              return (
                <div key={q.id} className={`answer-item ${isCorrect ? 'correct' : 'incorrect'}`}>
                  <div className="answer-header">
                    <span className="question-number">{t.exam.question} {index + 1}</span>
                    <span className={`answer-status ${isCorrect ? 'correct' : 'incorrect'}`}>
                      {isCorrect ? <><HiCheckCircle /> {t.chapter.correct}</> : <><HiXCircle /> {t.chapter.wrong}</>}
                    </span>
                  </div>
                  <p className="question-text">{q.question}</p>
                  <p className="your-answer">
                    {t.exam.yourAnswer}: {q.options[userAnswer] || t.exam.notAnswered}
                  </p>
                  {!isCorrect && (
                    <p className="correct-answer">
                      <HiCheckCircle className="correct-icon" />
                      {t.exam.correctAnswer}: {q.options[q.correct]}
                    </p>
                  )}
                  <p className="explanation">{q.explanation}</p>
                </div>
              )
            })}
          </div>

          <div className="exam-actions">
            <button onClick={resetExam} className="btn-retake">
              <FaRedo className="btn-icon" />
              {t.exam.retakeExam}
            </button>
            <button onClick={() => navigate('/')} className="btn-home">
              <FaHome className="btn-icon" />
              {t.exam.backToHome}
            </button>
          </div>
        </div>
      </div>
    )
  }

  const currentQ = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="exam">
      <div className="exam-header">
        <FaGraduationCap className="exam-header-icon" />
        <h1>{t.exam.title}</h1>
        <p>{t.exam.subtitle}</p>
      </div>

      <div className="exam-progress">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <p className="progress-text">
          {t.exam.question} {currentQuestion + 1} {t.exam.of} {questions.length}
        </p>
      </div>

      <div className="question-container">
        <div className="question-header">
          <span className="chapter-badge">{currentQ.chapter}</span>
        </div>
        <h2 className="question-text">
          <FaQuestionCircle className="question-icon" />
          {currentQ.question}
        </h2>

        <div className="options-container">
          {currentQ.options.map((option, index) => (
            <button
              key={index}
              className={`option-button ${answers[currentQuestion] === index ? 'selected' : ''}`}
              onClick={() => handleAnswer(index)}
            >
              <span className="option-letter">{String.fromCharCode(65 + index)}</span>
              <span className="option-text">{option}</span>
            </button>
          ))}
        </div>

        <div className="exam-navigation">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="nav-button"
          >
            ← {t.exam.previous}
          </button>
          <button
            onClick={handleNext}
            className="nav-button nav-button-primary"
          >
            {currentQuestion === questions.length - 1 ? t.exam.finishExam : `${t.exam.next} →`}
          </button>
        </div>
      </div>
    </div>
  )
}

export default FinalExam
