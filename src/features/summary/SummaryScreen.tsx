import { CouncilLogo, KnightHud } from '../../components/game/GameChrome';
import { SceneFrame } from '../../components/scene/SceneFrame';
import type { Knight } from '../../data/knights';
import { regularRooms, summaryBackgroundImage } from '../../data/rooms';
import type { GameAnswers } from '../../types/game';

type SummaryScreenProps = {
  knight: Knight;
  answers: GameAnswers;
  onReturnToKingdom: () => void;
};

function answerKey(roomId: string, questionId: string) {
  return `${roomId}.${questionId}`;
}

function answerLabel(answers: GameAnswers, roomId: string, questionId: string) {
  const value = answers[answerKey(roomId, questionId)];
  if (Array.isArray(value)) {
    return value.join(', ');
  }

  return value ? String(value) : 'Niet ingevuld';
}

function buildNarrative(knight: Knight, answers: GameAnswers) {
  const year = answerLabel(answers, 'kroeg', 'jaar');
  const region = answerLabel(answers, 'kaartenkamer', 'bestemmingen');
  const budget = answerLabel(answers, 'bordeel', 'budget');
  const organizer = answerLabel(answers, 'jesterstent', 'organisator');

  return `${knight.name}, ${knight.title.toLowerCase()}, kiest voor ${year}, zet ${region} op de kaart, bewaakt een schatkist van ${budget} roepies en schuift ${organizer} naar voren als organisator van het Spel der Spellen.`;
}

function summaryItems(answers: GameAnswers) {
  return [
    ['Jaar', answerLabel(answers, 'kroeg', 'jaar')],
    ['Periode', answerLabel(answers, 'kroeg', 'maand')],
    ['Duur van de reis', answerLabel(answers, 'slaapkamer', 'nachten')],
    ['Voorkeurregio', answerLabel(answers, 'kaartenkamer', 'bestemmingen')],
    ['Veto uitgesproken', answerLabel(answers, 'kaartenkamer', 'veto')],
    ['Reisbudget', `${answerLabel(answers, 'bordeel', 'budget')} roepies`],
    ['Nachtvertier budget', answerLabel(answers, 'bordeel', 'nachtbudget')],
    ['Spelorganisator', answerLabel(answers, 'jesterstent', 'organisator')],
  ];
}

export function SummaryScreen({ knight, answers, onReturnToKingdom }: SummaryScreenProps) {
  const items = summaryItems(answers);
  const totalBudget = answerLabel(answers, 'bordeel', 'budget');

  return (
    <SceneFrame backgroundImage={summaryBackgroundImage} className="scene-summary">
      <div className="stage stage-summary">
        <CouncilLogo label="De Raad van Drie" />

        <div className="top-banner-wrap">
          <div className="plaque plaque-title">Council Chamber</div>
          <div className="plaque plaque-subtitle">De Raad leest jouw lot</div>
        </div>

        <KnightHud knight={knight} />

        <aside className="seal-card parchment-panel ornate-panel">
          <h3>Raadsbesluit bezegeld</h3>
          <p>De Raad van Drie heeft jouw besluit bekrachtigd en verzegeld in het Grote Boek.</p>
        </aside>

        <section className="final-summary parchment-panel ornate-panel">
          <p className="final-summary-title">
            Sir {knight.name}, de {knight.title.toLowerCase()},
          </p>
          <p>{buildNarrative(knight, answers)}</p>
          <p className="final-summary-closing">Zo staat het geschreven. Zo zij het.</p>
          <button type="button" className="primary-cta final-summary-button" onClick={onReturnToKingdom}>
            Terug naar het kasteelplein
          </button>
        </section>

        <aside className="results-card ornate-frame">
          <h3>Samenvatting van jouw tocht</h3>
          <div className="results-list">
            {items.map(([label, value]) => (
              <div key={label} className="results-row">
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
          <div className="treasure-card">
            <span>Eindsaldo in de schatkist</span>
            <strong>{totalBudget} roepies</strong>
          </div>
        </aside>

        <div className="summary-councilors">
          {['Gras', 'Ynte', 'Thijs'].map((name) => (
            <div key={name} className="councilor-plaque">
              <strong>{name}</strong>
            </div>
          ))}
        </div>
      </div>

      <footer className="footer-nav">
        <button className="footer-button">Raadpleeg Kroniek</button>
        <button className="footer-button">Over het spel</button>
        <div className="footer-motto">Jouw stem. Jouw ridderschap. Jouw Koninkrijk.</div>
        <button className="footer-button">Privacy &amp; Beveiliging</button>
        <button className="footer-button footer-button-right">Hulp &amp; Support</button>
      </footer>
    </SceneFrame>
  );
}
