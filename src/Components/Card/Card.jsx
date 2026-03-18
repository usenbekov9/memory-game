import React from 'react';
import styles from './Card.module.css';

const Card = ({ card, onClick, isFlipped, isSolved }) => {
  return (
    <div 
      className={`${styles.card} ${isFlipped || isSolved ? styles.flipped : ''}`} 
      onClick={() => onClick(card)}
    >
      <div className={styles.inner}>
        <div className={styles.front}>?</div>
        <div className={styles.back}>
          {card.icon}
        </div>
      </div>
    </div>
  );
};

export default Card;