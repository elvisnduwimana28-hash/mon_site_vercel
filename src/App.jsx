import { useState } from 'react'
import './App.css'

function App() {
  const [likes, setLikes] = useState(0)

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h1>🚀 Test de Déploiement Vercel</h1>
      <p>Si vous voyez ceci, c'est que React fonctionne en ligne !</p>
      
      <div style={{ 
        padding: '20px', 
        border: '1px solid #ddd', 
        borderRadius: '8px', 
        display: 'inline-block',
        marginTop: '20px'
      }}>
        <p>Test d'interactivité (State React)</p>
        <button 
          onClick={() => setLikes(likes + 1)}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer',
            backgroundColor: 'black',
            color: 'white',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          J'aime ce déploiement ({likes})
        </button>
      </div>
    </div>
  )
}

export default App
