import { motion } from 'framer-motion';
import { CouncilLogo, KnightArt, KnightHud } from '../../components/game/GameChrome';
import { SceneFrame } from '../../components/scene/SceneFrame';
import type { Knight } from '../../data/knights';
import { kingdomBackgroundImage, regularRooms, rooms, type Room } from '../../data/rooms';

type KingdomScreenProps = {
  knight: Knight;
  completedRooms: string[];
  onOpenRoom: (roomId: string) => void;
};

function isCouncilUnlocked(completedRooms: string[]) {
  return regularRooms.every((room) => completedRooms.includes(room.id));
}

function MapNode({
  room,
  completed,
  locked,
  onOpen,
}: {
  room: Room;
  completed: boolean;
  locked: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      className={`map-node ${completed ? 'is-complete' : ''} ${locked ? 'is-locked' : ''}`.trim()}
      style={{ left: `${room.position.x}%`, top: `${room.position.y}%` }}
      disabled={locked}
      onClick={onOpen}
    >
      <span className="map-node-icon">{completed ? '\u2713' : locked ? '\u2022' : '!'}</span>
      <span className="plaque plaque-node">{room.shortLabel}</span>
      {locked ? <span className="map-node-hint">Ontgrendelt na alle andere locaties.</span> : null}
    </button>
  );
}

export function KingdomScreen({ knight, completedRooms, onOpenRoom }: KingdomScreenProps) {
  const councilUnlocked = isCouncilUnlocked(completedRooms);

  return (
    <SceneFrame backgroundImage={kingdomBackgroundImage} className="scene-kingdom">
      <div className="stage stage-kingdom">
        <CouncilLogo />

        <div className="top-banner-wrap">
          <div className="plaque plaque-title">Het Koninkrijk</div>
          <div className="plaque plaque-subtitle">Verken het Koninkrijk en bezoek alle locaties.</div>
        </div>

        <KnightHud knight={knight} completedCount={completedRooms.filter((id) => id !== 'council').length} totalCount={regularRooms.length} />

        <div className="kingdom-player">
          <KnightArt knight={knight} className="player-art player-art-kingdom" framed />
        </div>

        <div className="map-field">
          {rooms.map((room) => {
            const completed = completedRooms.includes(room.id);
            const locked = room.kind === 'council' ? !councilUnlocked : false;
            return (
              <MapNode
                key={room.id}
                room={room}
                completed={completed}
                locked={locked}
                onOpen={() => onOpenRoom(room.id)}
              />
            );
          })}
        </div>
      </div>

      <footer className="footer-nav">
        <button className="footer-button">Instellingen</button>
        <button className="footer-button">Over het spel</button>
        <div className="footer-motto">Jouw stem. Jouw ridderschap. Jouw Koninkrijk.</div>
        <button className="footer-button">Privacy &amp; Beveiliging</button>
        <button className="footer-button footer-button-right">Hulp &amp; Support</button>
      </footer>
    </SceneFrame>
  );
}
