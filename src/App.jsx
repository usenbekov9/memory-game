import React, { useState, useEffect } from 'react';
import { Rocket, Ghost, Heart, Star, Zap, Moon, Anchor, Sun } from 'lucide-react';
import Card from './components/Card/Card';
import styles from './App.module.css';

const iconList = [
  { type: 'rocket', icon: <Rocket size={32} /> },
  { type: 'ghost', icon: <Ghost size={32} /> },
  { type: 'heart', icon: <Heart size={32} /> },
  { type: 'star', icon: <Star size={32} /> },
  { type: 'zap', icon: <Zap size={32} /> },
  { type: 'moon', icon: <Moon size={32} /> },
  { type: 'anchor', icon: <Anchor size={32} /> },
  { type: 'sun', icon: <Sun size={32} /> },
];

function App() {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [solvedCards, setSolvedCards] = useState([]);
  const [disabled, setDisabled] = useState(false);

  const initGame = () => {
    const deck = [...iconList, ...iconList]
      .sort(() => Math.random() - 0.5)
      .map((item, index) => ({ ...item, id: index }));
    setCards(deck);
    setSolvedCards([]);
    setFlippedCards([]);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCardClick = (card) => {
    if (disabled || flippedCards.some(f => f.id === card.id) || solvedCards.includes(card.type)) return;

    const newFlipped = [...flippedCards, card];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setDisabled(true);
      if (newFlipped[0].type === newFlipped[1].type) {
        setSolvedCards(prev => [...prev, card.type]);
        resetTurn();
      } else {
        setTimeout(() => resetTurn(), 800);
      }
    }
  };

  const resetTurn = () => {
    setFlippedCards([]);
    setDisabled(false);
  };

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <h1>Mind Match</h1>
        <button onClick={initGame} className={styles.btn}>New Game</button>
      </header>

      <main className={styles.grid}>
        {cards.map(card => (
          <Card 
            key={card.id}
            card={card}
            onClick={handleCardClick}
            isFlipped={flippedCards.some(f => f.id === card.id)}
            isSolved={solvedCards.includes(card.type)}
          />
        ))}
      </main>

      {solvedCards.length === iconList.length && (
        <div className={styles.winMessage}>Вы победили! 🎉</div>
      )}
    </div>
  );
}

export default App;