import { useState } from 'react'
import { FaBox, FaCheckCircle, FaTimesCircle } from 'react-icons/fa'
import { HiLightBulb, HiCheckCircle as HiCheck } from 'react-icons/hi'
import { useLanguage } from '../contexts/LanguageContext'
import CodeExample from '../components/CodeExample'
import './Chapter.css'

function Chapter4() {
  const { t } = useLanguage()
  const [userName, setUserName] = useState('Sara')
  const [userAge, setUserAge] = useState(25)

  // Example components for demonstration
  function Welcome({ name }) {
    return <h2>Bonjour, {name}!</h2>
  }

  function UserInfo({ user }) {
    return (
      <div>
        <p>Nom: {user.name}</p>
        <p>Âge: {user.age}</p>
      </div>
    )
  }

  return (
    <div className="chapter">
      <div className="chapter-header">
        <FaBox className="chapter-title-icon" />
        <h1>{t.chapter.ch4Title}</h1>
        <p>{t.chapter.ch4Subtitle}</p>
      </div>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch4WhatAreProps}
        </h2>
        <p dangerouslySetInnerHTML={{ __html: t.chapter.ch4PropsDesc }} />
        <div className="components-grid">
          <div className="component-card">
            <h3>{t.chapter.keyCharacteristics}</h3>
            <ul>
              <li>En lecture seule (immuable)</li>
              <li>Passées du parent à l'enfant</li>
              <li>Peuvent être de n'importe quel type JavaScript</li>
              <li>Aucune limite sur le nombre de props</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch4PassingProps}
        </h2>
        <p>{t.chapter.ch4PassingDesc}</p>
        
        <CodeExample
          code={`// Composant Fonctionnel
function Welcome(props) {
  return <h1>Bonjour, {props.name}!</h1>;
}

// Utilisation
<Welcome name="Sara" />
<Welcome name="John" />`}
          explanation="Les props sont passées comme attributs et accessibles via l'objet props"
          liveResult={
            <div>
              <h1 style={{ margin: '0.5rem 0', fontSize: '1.25rem' }}>Bonjour, Sara!</h1>
              <h1 style={{ margin: '0.5rem 0', fontSize: '1.25rem' }}>Bonjour, John!</h1>
            </div>
          }
        />

        <div className="live-demo">
          <h4>{t.chapter.liveExample}:</h4>
          <input 
            type="text" 
            value={userName} 
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Entrez le nom"
            style={{ padding: '0.5rem', margin: '0.5rem 0', width: '200px' }}
          />
          <Welcome name={userName} />
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch4PropsTypes}
        </h2>
        <p>{t.chapter.ch4PropsTypesDesc}</p>
        
        <CodeExample
          code={`<Welcome name="Sara" />           // String
<User age={25} />                  // Number
<Button isActive />                // Boolean
<List items={[1, 2, 3]} />         // Array
<UserInfo user={{name: "Sara"}} /> // Object`}
          explanation="Les props peuvent être de n'importe quel type JavaScript"
          liveResult={
            <div style={{ textAlign: 'left' }}>
              <p style={{ margin: '0.25rem 0' }}>String: "Sara"</p>
              <p style={{ margin: '0.25rem 0' }}>Number: 25</p>
              <p style={{ margin: '0.25rem 0' }}>Boolean: true</p>
              <p style={{ margin: '0.25rem 0' }}>Array: [1, 2, 3]</p>
              <p style={{ margin: '0.25rem 0' }}>Object: {"{name: 'Sara'}"}</p>
            </div>
          }
        />
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch4Destructuring}
        </h2>
        <p>{t.chapter.ch4DestructuringDesc}</p>
        
        <CodeExample
          code={`// Sans déstructuration
function UserInfo(props) {
  return <div>{props.user.name}</div>;
}

// Avec déstructuration
function UserInfo({ user }) {
  return <div>{user.name}</div>;
}`}
          explanation="La déstructuration rend le code plus propre et plus facile à lire"
          liveResult={<div>Sara</div>}
        />

        <div className="live-demo">
          <h4>{t.chapter.liveExample}:</h4>
          <div style={{ marginBottom: '1rem' }}>
            <input 
              type="text" 
              value={userName} 
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Nom"
              style={{ padding: '0.5rem', marginRight: '0.5rem', width: '150px' }}
            />
            <input 
              type="number" 
              value={userAge} 
              onChange={(e) => setUserAge(e.target.value)}
              placeholder="Âge"
              style={{ padding: '0.5rem', width: '100px' }}
            />
          </div>
          <UserInfo user={{ name: userName, age: userAge }} />
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch4DefaultProps}
        </h2>
        <p>{t.chapter.ch4DefaultDesc}</p>
        
        <CodeExample
          code={`function Welcome({ name = "Invité" }) {
  return <h1>Bonjour, {name}!</h1>;
}

<Welcome />           // "Bonjour, Invité!"
<Welcome name="Sara" /> // "Bonjour, Sara!"`}
          explanation="Les props par défaut garantissent que les composants fonctionnent même lorsque les props sont manquantes"
          liveResult={
            <div>
              <h1 style={{ margin: '0.5rem 0', fontSize: '1.25rem' }}>Bonjour, Invité!</h1>
              <h1 style={{ margin: '0.5rem 0', fontSize: '1.25rem' }}>Bonjour, Sara!</h1>
            </div>
          }
        />
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch4ReadOnly}
        </h2>
        <p dangerouslySetInnerHTML={{ __html: t.chapter.ch4ReadOnlyDesc }} />
        
        <div className="code-comparison">
          <div>
            <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaTimesCircle style={{ color: '#ef4444' }} /> {t.chapter.wrongLabel}:</strong>
            <CodeExample
              code={`function Welcome(props) {
  props.name = "John"; // ERREUR!
  return <h1>Bonjour, {props.name}!</h1>;
}`}
              explanation="Impossible de modifier les props - elles sont en lecture seule"
            />
          </div>
          <div>
            <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaCheckCircle style={{ color: '#10b981' }} /> {t.chapter.correctLabel}:</strong>
            <CodeExample
              code={`function Welcome({ name }) {
  // Utiliser state si vous devez changer les valeurs
  const [currentName, setCurrentName] = useState(name);
  return <h1>Bonjour, {currentName}!</h1>;
}`}
              explanation="Utiliser state pour les valeurs qui doivent changer"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <h2>
          <HiLightBulb className="section-title-icon" />
          {t.chapter.ch4PropTypes}
        </h2>
        <p>{t.chapter.ch4PropTypesDesc}</p>
        
        <CodeExample
          code={`import PropTypes from 'prop-types';

function UserInfo({ name, age, email }) {
  return (
    <div>
      <h1>{name}</h1>
      <p>Âge: {age}</p>
      <p>Email: {email}</p>
    </div>
  );
}

UserInfo.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired,
  email: PropTypes.string
};

// PropTypes courants:
// PropTypes.string
// PropTypes.number
// PropTypes.bool
// PropTypes.array
// PropTypes.object
// PropTypes.func
// PropTypes.element
// PropTypes.oneOf(['News', 'Photos'])
// PropTypes.arrayOf(PropTypes.number)
// PropTypes.shape({
//   name: PropTypes.string,
//   age: PropTypes.number
// })`}
          explanation="PropTypes valide les types de props et affiche des avertissements en mode développement"
        />
      </section>
    </div>
  )
}

export default Chapter4
