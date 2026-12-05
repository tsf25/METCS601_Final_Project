// Interactive HTML5 Drag-and-Drop game tier list widget for the About page
import { useState } from 'react';

const INITIAL_GAMES = [
  { id: 'elden-ring', title: 'Elden Ring', genre: 'Action RPG', tier: 'pool' },
  { id: 'rdr2', title: 'Red Dead Redemption 2', genre: 'Open World', tier: 'pool' },
  { id: 'cyberpunk-2077', title: 'Cyberpunk 2077', genre: 'Sci-Fi RPG', tier: 'pool' },
  { id: 'fonv', title: 'Fallout: New Vegas', genre: 'RPG', tier: 'pool' },
  { id: 'gow', title: 'God of War', genre: 'Action', tier: 'pool' },
  { id: 'ghost-tsushima', title: 'Ghost of Tsushima', genre: 'Action', tier: 'pool' },
  { id: 're4', title: 'Resident Evil 4', genre: 'Survival Horror', tier: 'pool' },
  { id: 'zelda-totk', title: 'Zelda: Tears of the Kingdom', genre: 'Adventure', tier: 'pool' },
  { id: 'gta5', title: 'Grand Theft Auto V', genre: 'Open World', tier: 'pool' },
  { id: 'mgs3', title: 'MGS 3: Snake Eater', genre: 'Stealth', tier: 'pool' },
];

const TIERS = [
  { id: 'S', label: 'S', subtitle: 'All-Time' },
  { id: 'A', label: 'A', subtitle: 'Great' },
  { id: 'B', label: 'B', subtitle: 'Solid' },
];

function GameTierList() {
  const [games, setGames] = useState(INITIAL_GAMES);
  const [draggedId, setDraggedId] = useState(null);
  const [activeZone, setActiveZone] = useState(null);

  function handleDragStart(event, gameId) {
    setDraggedId(gameId);
    event.dataTransfer.setData('text/plain', gameId);
    event.dataTransfer.effectAllowed = 'move';
  }

  function handleDragOver(event, zoneId) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    if (activeZone !== zoneId) {
      setActiveZone(zoneId);
    }
  }

  function handleDragLeave() {
    setActiveZone(null);
  }

  function handleDrop(event, targetTier) {
    event.preventDefault();
    const gameId = event.dataTransfer.getData('text/plain') || draggedId;
    if (!gameId) return;

    setGames((prev) =>
      prev.map((game) => (game.id === gameId ? { ...game, tier: targetTier } : game))
    );
    setDraggedId(null);
    setActiveZone(null);
  }

  function handleReset() {
    setGames(INITIAL_GAMES);
    setDraggedId(null);
    setActiveZone(null);
  }

  const unrankedGames = games.filter((game) => game.tier === 'pool');

  return (
    <section className="card tier-section" aria-label="Interactive Game Tier List">
      <div className="tier-header">
        <div>
          <h2 className="section-heading">Favorite Games Tier List</h2>
          <p className="body-text">
            Have fun — rank my favorite games! Drag and drop any title below into S, A, or B tier
            to build your own lineup.
          </p>
        </div>
        <button type="button" onClick={handleReset} className="btn btn-outline">
          Reset Tiers
        </button>
      </div>

      <div className="tier-board">
        {TIERS.map((tier) => {
          const tierGames = games.filter((game) => game.tier === tier.id);
          const isOver = activeZone === tier.id;

          return (
            <div key={tier.id} className="tier-row">
              <div className={`tier-label tier-label-${tier.id.toLowerCase()}`}>
                <span className="tier-letter">{tier.label}</span>
                <span className="tier-sub">{tier.subtitle}</span>
              </div>

              <div
                className={isOver ? 'tier-dropzone dropzone-active' : 'tier-dropzone'}
                onDragOver={(e) => handleDragOver(e, tier.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, tier.id)}
              >
                {tierGames.length === 0 ? (
                  <span className="tier-placeholder">Drop games here</span>
                ) : (
                  tierGames.map((game) => (
                    <div
                      key={game.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, game.id)}
                      className="game-chip"
                    >
                      <span className="game-chip-title">{game.title}</span>
                      <span className="game-chip-genre">{game.genre}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="tier-pool-wrap">
        <h3 className="tier-pool-heading">Unranked Pool ({unrankedGames.length})</h3>
        <div
          className={activeZone === 'pool' ? 'tier-pool dropzone-active' : 'tier-pool'}
          onDragOver={(e) => handleDragOver(e, 'pool')}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, 'pool')}
        >
          {unrankedGames.length === 0 ? (
            <span className="tier-placeholder">All games ranked! Drag any card back here to unrank.</span>
          ) : (
            unrankedGames.map((game) => (
              <div
                key={game.id}
                draggable
                onDragStart={(e) => handleDragStart(e, game.id)}
                className="game-chip"
              >
                <span className="game-chip-title">{game.title}</span>
                <span className="game-chip-genre">{game.genre}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default GameTierList;