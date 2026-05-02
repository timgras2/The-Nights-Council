import { motion } from 'framer-motion';
import { CouncilLogo, KnightArt, KnightHud } from '../../components/game/GameChrome';
import { SceneFrame } from '../../components/scene/SceneFrame';
import type { Knight } from '../../data/knights';
import { regularRooms, type Question, type Room } from '../../data/rooms';
import type { GameAnswers } from '../../types/game';

type RoomScreenProps = {
  knight: Knight;
  room: Room;
  answers: GameAnswers;
  completedRooms: string[];
  onBack: () => void;
  onSetAnswer: (roomId: string, questionId: string, value: string | string[] | number) => void;
  onComplete: (roomId: string) => void;
};

function answerKey(roomId: string, questionId: string) {
  return `${roomId}.${questionId}`;
}

function getAnswer(answers: GameAnswers, roomId: string, questionId: string) {
  return answers[answerKey(roomId, questionId)];
}

function isAnswered(question: Question, value: GameAnswers[string]) {
  if (question.type === 'multi-select') {
    return Array.isArray(value) && value.length > 0;
  }

  return value !== undefined && value !== '';
}

function roomComplete(room: Room, answers: GameAnswers) {
  return room.questions.every((question) => isAnswered(question, getAnswer(answers, room.id, question.id)));
}

function SummaryStrip({ answers }: { answers: GameAnswers }) {
  return (
    <div className="summary-strip">
      <h3>Raadpleeg Kroniek</h3>
      {regularRooms.map((room) => (
        <section key={room.id} className="summary-strip-section">
          <strong>{room.shortLabel}</strong>
          <ul>
            {room.questions.map((question) => {
              const value = getAnswer(answers, room.id, question.id);
              const label = Array.isArray(value) ? value.join(', ') : value;
              return <li key={question.id}>{label ? String(label) : 'Niet ingevuld'}</li>;
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

function QuestionBlock({
  room,
  question,
  answers,
  onSetAnswer,
}: {
  room: Room;
  question: Question;
  answers: GameAnswers;
  onSetAnswer: RoomScreenProps['onSetAnswer'];
}) {
  const value = getAnswer(answers, room.id, question.id);

  if (question.type === 'slider') {
    const sliderValue = typeof value === 'number' ? value : question.defaultValue;

    return (
      <fieldset className="question-block">
        <legend>{question.text}</legend>
        <div className="slider-answer">
          <div className="slider-labels">
            <span>{question.minLabel}</span>
            <strong>{sliderValue}</strong>
            <span>{question.maxLabel}</span>
          </div>
          <input
            type="range"
            min={question.min}
            max={question.max}
            value={sliderValue}
            onChange={(event) => onSetAnswer(room.id, question.id, Number(event.target.value))}
          />
        </div>
      </fieldset>
    );
  }

  const current = value;

  return (
    <fieldset className="question-block">
      <legend>{question.text}</legend>
      <div className={`option-grid ${question.type}`.trim()}>
        {question.options.map((option) => {
          const selected = Array.isArray(current) ? current.includes(option) : current === option;

          return (
            <button
              key={option}
              type="button"
              className={`answer-option ${selected ? 'selected' : ''}`.trim()}
              onClick={() => {
                if (question.type === 'multi-select') {
                  const existing = Array.isArray(current) ? current : [];
                  const nextValue = existing.includes(option)
                    ? existing.filter((item) => item !== option)
                    : [...existing, option];
                  onSetAnswer(room.id, question.id, nextValue);
                  return;
                }

                onSetAnswer(room.id, question.id, option);
              }}
            >
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function RoomScreen({ knight, room, answers, completedRooms, onBack, onSetAnswer, onComplete }: RoomScreenProps) {
  const isComplete = roomComplete(room, answers);
  const completedCount = completedRooms.filter((id) => id !== 'council').length;

  return (
    <SceneFrame backgroundImage={room.backgroundImage} className={`scene-room room-${room.id}`.trim()}>
      <div className="stage stage-room">
        <CouncilLogo label={room.shortLabel} />

        <div className="top-banner-wrap">
          <div className="plaque plaque-title">{room.title}</div>
          <div className="plaque plaque-subtitle">{room.subtitle}</div>
        </div>

        <KnightHud knight={knight} completedCount={completedCount} totalCount={regularRooms.length} />

        <div className="room-player">
          <KnightArt knight={knight} className="player-art player-art-room" framed />
        </div>

        <div className="npc-card ornate-frame">
          <div className="plaque plaque-compact npc-name">{room.npc}</div>
          <p>{room.intro}</p>
        </div>

        <motion.section
          className="ornate-panel parchment-panel question-panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {room.kind === 'council' ? <SummaryStrip answers={answers} /> : null}
          {room.questions.map((question) => (
            <QuestionBlock key={question.id} room={room} question={question} answers={answers} onSetAnswer={onSetAnswer} />
          ))}
          <div className="question-actions">
            <button type="button" className="secondary-cta" onClick={onBack}>
              Terug naar Kaart
            </button>
            <button
              type="button"
              className="primary-cta panel-submit"
              disabled={!isComplete}
              onClick={() => onComplete(room.id)}
            >
              {room.kind === 'council' ? 'Bezegel de Raad' : 'Antwoorden opslaan'}
            </button>
          </div>
        </motion.section>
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
