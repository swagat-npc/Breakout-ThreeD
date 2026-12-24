import { useEffect, useState } from 'react'
import titleTeal from './assets/title-teal.png'
import titleGold from './assets/title-gold.png'
import './App.css'
import Game from './components/Game';

function App() {
  const [titleImg] = useState(() => Math.random() < 0.5 ? titleTeal : titleGold);

  useEffect(() => {

  }, []);

  const startGame = () => {
    console.log("Hello!");
  }

  return (
    <>
      <section id="header">
        <div className="title">
          <img src={titleImg} className="base" alt="Title" />
        </div>
        <div>
          <h2>It's coming soon</h2>
        </div>
        <button
          type="button"
          className="action-btn"
          onClick={startGame}
        >
          Play
        </button>
      </section>

      <div className="ticks"></div>
      <div className="ticks"></div>
      <section id="spacer"></section>

      <Game />
    </>
  )
}

export default App
