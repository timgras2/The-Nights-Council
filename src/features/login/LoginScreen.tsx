import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import loginBackground from '../../assets/backgrounds/login-bg.png';
import { CouncilLogo, KnightArt } from '../../components/game/GameChrome';
import { SceneFrame } from '../../components/scene/SceneFrame';
import { findKnightByCode, getAllKnightCodes, type Knight } from '../../data/knights';

type LoginScreenProps = {
  activeKnight: Knight | null;
  onLogin: (code: string) => boolean;
};

function KnightPreview({ knight }: { knight: Knight | null }) {
  return (
    <motion.aside
      className={`ornate-frame login-preview ${knight ? `effect-${knight.effect}` : ''}`.trim()}
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="card-title-row">
        <span className="card-kicker">Ridder</span>
        <strong>{knight?.name ?? 'Onbekend'}</strong>
      </div>
      <div className="login-preview-figure">
        {knight ? <KnightArt knight={knight} framed className="login-preview-art" /> : <span className="knight-placeholder">?</span>}
      </div>
      <div className="trait-bar">
        <span>Trait</span>
        <strong>{knight?.trait ?? 'Voer een riddercode in om je avatar te tonen.'}</strong>
      </div>
      <p className="note-block">Deze trait blijft de hele sessie zichtbaar voor alle spelers.</p>
    </motion.aside>
  );
}

export function LoginScreen({ activeKnight, onLogin }: LoginScreenProps) {
  const [code, setCode] = useState(activeKnight?.code ?? '');
  const [showError, setShowError] = useState(false);
  const placeholder = getAllKnightCodes()[4] ?? 'ARTHUR07';
  const previewKnight = useMemo(() => findKnightByCode(code), [code]);

  return (
    <SceneFrame backgroundImage={loginBackground} className="scene-login">
      <div className="screen-grid login-grid">
        <div className="logo-column">
          <CouncilLogo />
        </div>

        <motion.section
          className="ornate-panel parchment-panel login-panel"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: 'easeOut' }}
        >
          <p className="panel-lead">Voer je riddercode in</p>
          <div className="code-input-shell">
            <input
              type="text"
              value={code}
              onChange={(event) => {
                setCode(event.target.value.toUpperCase());
                if (showError) {
                  setShowError(false);
                }
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  if (!code.trim()) {
                    setShowError(true);
                    return;
                  }
                  setShowError(!onLogin(code));
                }
              }}
              maxLength={10}
              spellCheck={false}
              placeholder={placeholder}
              aria-label="Riddercode"
            />
            <span className="code-input-badge" aria-hidden="true">
              {previewKnight?.sigil ?? 'KC'}
            </span>
          </div>
          <button
            type="button"
            className="primary-cta"
            onClick={() => {
              if (!code.trim()) {
                setShowError(true);
                return;
              }
              setShowError(!onLogin(code));
            }}
          >
            Betreed het Koninkrijk
          </button>
          {showError ? <p className="panel-error">Ongeldige riddercode. Probeer een bekende ridder van de Raad.</p> : null}
        </motion.section>

        <KnightPreview knight={previewKnight} />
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
