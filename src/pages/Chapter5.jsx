import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { FaAnchor, FaCheckCircle, FaTimesCircle } from 'react-icons/fa'
import { HiLightBulb, HiCheckCircle } from 'react-icons/hi'
import { useLanguage } from '../contexts/LanguageContext'
import CodeExample from '../components/CodeExample'
import './Chapter.css'

function Chapter5() {
  const { t } = useLanguage()
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const [timer, setTimer] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const inputRef = useRef(null)
  const [expensiveValue, setExpensiveValue] = useState(10)

  // useEffect example
  useEffect(() => {
    document.title = `Compte: ${count}`
  }, [count])

  // Timer effect
  useEffect(() => {
    let interval = null
    if (isRunning) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1)
      }, 1000)
    } else {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [isRunning])

  // useMemo example
  const expensiveCalculation = useMemo(() => {
    console.log('Calcul en cours...')
    let result = 0
    for (let i = 0; i < expensiveValue * 1000000; i++) {
      result += i
    }
    return result
  }, [expensiveValue])

  // useCallback example
  const handleClick = useCallback(() => {
    alert(`Le compte est: ${count}`)
  }, [count])

  return (
    <div className="chapter">
      <div className="chapter-header">
        <FaAnchor className="chapter-title-icon" />
        <h1>{t.chapter.ch5Title}</h1>
        <p>{t.chapter.ch5Subtitle}</p>
      </div>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch5WhatAreHooks}
        </h2>
        <p>{t.chapter.ch5HooksDesc}</p>
        <div className="components-grid">
          <div className="component-card">
            <h3>{t.chapter.whyHooks}</h3>
            <ul>
              <li>Utiliser l'état sans classes</li>
              <li>Réutiliser la logique avec état</li>
              <li>Code plus simple et plus propre</li>
              <li>Meilleures performances</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch5RulesOfHooks}
        </h2>
        <div className="key-rules">
          <div className="key-rule">
            <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaCheckCircle style={{ color: '#10b981' }} /> {t.chapter.do}:</strong>
            <ul>
              <li>Appeler les hooks au niveau supérieur</li>
              <li>Appeler uniquement depuis les fonctions React</li>
              <li>Utiliser le préfixe 'use' pour les hooks personnalisés</li>
            </ul>
          </div>
          <div className="key-rule">
            <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaTimesCircle style={{ color: '#ef4444' }} /> {t.chapter.dont}:</strong>
            <ul>
              <li>Appeler dans des boucles ou conditions</li>
              <li>Appeler depuis des fonctions JavaScript régulières</li>
              <li>Appeler conditionnellement</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch5UseState}
        </h2>
        <p dangerouslySetInnerHTML={{ __html: t.chapter.ch5UseStateDesc }} />
        
        <CodeExample
          code={`import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Compte: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Incrémenter
      </button>
      <button onClick={() => setCount(prev => prev - 1)}>
        Décrémenter
      </button>
    </div>
  );
}`}
          explanation="useState retourne [état, setState]. Utilisez setState pour mettre à jour l'état."
        />

        <div className="live-demo">
          <h4>{t.chapter.liveExample}:</h4>
          <div className="component-demo">
            <p>Compte: <strong>{count}</strong></p>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
              <button onClick={() => setCount(count + 1)}>+</button>
              <button onClick={() => setCount(count - 1)}>-</button>
              <button onClick={() => setCount(0)}>Réinitialiser</button>
            </div>
          </div>
        </div>

        <p style={{ marginTop: '1rem', color: '#9ca3af', fontSize: '0.9rem' }}>
          Vous pouvez utiliser plusieurs hooks useState pour différentes valeurs d'état.
        </p>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch5UseEffect}
        </h2>
        <p dangerouslySetInnerHTML={{ __html: t.chapter.ch5UseEffectDesc }} />
        
        <CodeExample
          code={`import { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
    
    // Fonction de nettoyage
    return () => clearInterval(interval);
  }, []); // Tableau vide = s'exécute une fois au montage
  
  return <p>Minuteur: {seconds}s</p>;
}`}
          explanation="useEffect s'exécute après le rendu. Tableau de dépendances vide signifie qu'il s'exécute une fois au montage."
        />

        <div className="live-demo">
          <h4>{t.chapter.liveExample} Minuteur:</h4>
          <div className="component-demo">
            <p>Minuteur: <strong>{timer}s</strong></p>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
              <button onClick={() => setIsRunning(!isRunning)}>
                {isRunning ? 'Pause' : 'Démarrer'}
              </button>
              <button onClick={() => setTimer(0)}>Réinitialiser</button>
            </div>
          </div>
        </div>

        <p style={{ marginTop: '1rem', color: '#9ca3af', fontSize: '0.9rem' }}>
          {t.chapter.useEffectDependenciesDesc}
        </p>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch5UseRef}
        </h2>
        <p dangerouslySetInnerHTML={{ __html: t.chapter.ch5UseRefDesc }} />
        
        <CodeExample
          code={`import { useRef } from 'react';

function TextInput() {
  const inputRef = useRef(null);
  
  const focusInput = () => {
    inputRef.current.focus();
  };
  
  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}`}
          explanation="useRef est utile pour accéder aux éléments DOM ou stocker des valeurs mutables"
          liveResult={
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="text" placeholder="Champ de texte" style={{ padding: '0.5rem', width: '150px' }} />
              <button style={{ padding: '0.5rem 1rem' }}>Focus Input</button>
            </div>
          }
        />

        <div className="live-demo">
          <h4>{t.chapter.liveExample}:</h4>
          <div className="component-demo">
            <input 
              ref={inputRef}
              type="text" 
              placeholder="Cliquez sur le bouton pour focus"
              style={{ padding: '0.5rem', marginRight: '0.5rem' }}
            />
            <button onClick={() => inputRef.current?.focus()}>
              Focus Input
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch5UseMemo}
        </h2>
        <p dangerouslySetInnerHTML={{ __html: t.chapter.ch5UseMemoDesc }} />
        
        <CodeExample
          code={`import { useMemo } from 'react';

function ExpensiveComponent({ num }) {
  const expensiveValue = useMemo(() => {
    let result = 0;
    for (let i = 0; i < num * 1000000; i++) {
      result += i;
    }
    return result;
  }, [num]); // Ne recalcule que quand 'num' change
  
  return <p>Résultat: {expensiveValue}</p>;
}`}
          explanation="useMemo empêche les recalculs inutiles à chaque rendu"
        />

        <div className="live-demo">
          <h4>{t.chapter.liveExample}:</h4>
          <div className="component-demo">
            <input 
              type="number" 
              value={expensiveValue}
              onChange={(e) => setExpensiveValue(Number(e.target.value))}
              style={{ padding: '0.5rem', marginBottom: '1rem' }}
            />
            <p>Valeur Calculée: {expensiveCalculation}</p>
            <p style={{ fontSize: '0.9rem', color: '#b0b0b0' }}>
              (Vérifiez la console pour voir quand le calcul s'exécute)
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch5UseCallback}
        </h2>
        <p dangerouslySetInnerHTML={{ __html: t.chapter.ch5UseCallbackDesc }} />
        
        <CodeExample
          code={`import { useCallback } from 'react';

function Parent() {
  const [count, setCount] = useState(0);
  
  const handleClick = useCallback(() => {
    console.log('Count:', count);
  }, [count]); // Fonction recréée uniquement quand 'count' change
  
  return <Child onClick={handleClick} />;
}`}
          explanation="useCallback empêche les composants enfants de se re-rendre inutilement"
        />
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch5OtherHooks}
        </h2>
        <div className="hooks-grid">
          <div className="hook-card">
            <h3>useContext</h3>
            <p>Accéder aux valeurs de contexte React</p>
            <code>const value = useContext(MyContext)</code>
          </div>
          <div className="hook-card">
            <h3>useReducer</h3>
            <p>Alternative à useState pour état complexe</p>
            <code>const [state, dispatch] = useReducer(reducer, initialState)</code>
          </div>
          <div className="hook-card">
            <h3>useLayoutEffect</h3>
            <p>Effet synchrone avant la peinture du navigateur</p>
            <code>useLayoutEffect(() => {'{...}'}, [deps])</code>
          </div>
          <div className="hook-card">
            <h3>Hooks Personnalisés</h3>
            <p>Logique avec état réutilisable</p>
            <code>function useCustomHook() {'{...}'}</code>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Chapter5
