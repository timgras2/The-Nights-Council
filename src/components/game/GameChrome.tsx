import type { Knight } from '../../data/knights';
import characterSheet from '../../../designs/characters.png';
import councilLogo from '../../assets/backgrounds/council-logo.png';

type CouncilLogoProps = {
  label?: string;
};

type KnightArtProps = {
  knight: Knight;
  className?: string;
  framed?: boolean;
};

type KnightHudProps = {
  knight: Knight;
  completedCount?: number;
  totalCount?: number;
};

function portraitClass(portraitKey: string) {
  return `portrait-${portraitKey}`;
}

export function CouncilLogo({ label }: CouncilLogoProps) {
  return (
    <div className="logo-stack">
      <img className="game-logo" src={councilLogo} alt="The Knight's Council" />
      {label ? <div className="plaque plaque-compact logo-label">{label}</div> : null}
    </div>
  );
}

export function KnightArt({ knight, className, framed = false }: KnightArtProps) {
  return (
    <div className={`knight-render effect-${knight.effect} ${className ?? ''}`.trim()}>
      {framed ? <div className="trait-cloud" aria-hidden="true" /> : null}
      <span
        className={`knight-art ${portraitClass(knight.portraitKey)}`}
        style={{ backgroundImage: `url(${characterSheet})` }}
        aria-hidden="true"
      />
    </div>
  );
}

export function KnightHud({ knight, completedCount, totalCount }: KnightHudProps) {
  return (
    <aside className="knight-hud">
      <div className="hud-card hud-knight-card">
        <span className="hud-label">Ridder</span>
        <strong>{knight.name}</strong>
      </div>
      <div className="hud-card hud-trait-card">
        <span className="hud-label">Trait</span>
        <strong>{knight.trait}</strong>
      </div>
      {completedCount !== undefined && totalCount !== undefined ? (
        <div className="hud-card hud-progress-card">
          <span className="hud-label">Bezochte locaties</span>
          <strong>
            {completedCount} / {totalCount} voltooid
          </strong>
          <div className="progress-row" aria-hidden="true">
            {Array.from({ length: totalCount }).map((_, index) => (
              <span key={index} className={`progress-dot ${index < completedCount ? 'done' : ''}`.trim()} />
            ))}
          </div>
        </div>
      ) : null}
    </aside>
  );
}
