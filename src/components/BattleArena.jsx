
import { useState } from "react";

export default function BattleArena() {
  const [playerHP, setPlayerHP] = useState(100);
  const [enemyHP, setEnemyHP] = useState(100);

  function attack() {
    const damage = Math.floor(Math.random() * 20) + 5;
    setEnemyHP(hp => Math.max(hp - damage, 0));
  }

  return (
    <div className="arena">
      <h1>Kanto Gen1 Battle Simulator</h1>

      <div className="pokemon-card">
        <h2>Enemy Pokémon</h2>
        <div className="hp-bar">
          <div className="hp-fill" style={{ width: `${enemyHP}%` }} />
        </div>
        <p>HP: {enemyHP}</p>
      </div>

      <div className="pokemon-card">
        <h2>Your Pokémon</h2>
        <div className="hp-bar">
          <div className="hp-fill" style={{ width: `${playerHP}%` }} />
        </div>
        <p>HP: {playerHP}</p>
      </div>

      <button onClick={attack}>Attack</button>
    </div>
  );
}
