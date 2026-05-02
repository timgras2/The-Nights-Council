import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LoginScreen } from './features/login/LoginScreen';
import { KingdomScreen } from './features/kingdom/KingdomScreen';
import { RoomScreen } from './features/room/RoomScreen';
import { SummaryScreen } from './features/summary/SummaryScreen';
import { findKnightByCode, type Knight } from './data/knights';
import { rooms } from './data/rooms';
import type { GameAnswers, ScreenState, SessionState } from './types/game';

const STORAGE_KEY = 'tnc.react.session';

function loadSession() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    return JSON.parse(raw) as SessionState;
  } catch {
    return null;
  }
}

function findRoom(roomId: string) {
  return rooms.find((room) => room.id === roomId) ?? null;
}

export default function App() {
  const [screen, setScreen] = useState<ScreenState>({ kind: 'login' });
  const [activeKnight, setActiveKnight] = useState<Knight | null>(null);
  const [completedRooms, setCompletedRooms] = useState<string[]>([]);
  const [answers, setAnswers] = useState<GameAnswers>({});

  useEffect(() => {
    const saved = loadSession();
    if (!saved) {
      return;
    }

    const knight = findKnightByCode(saved.code);
    if (!knight) {
      return;
    }

    setActiveKnight(knight);
    setCompletedRooms(saved.completedRooms ?? []);
    setAnswers(saved.answers ?? {});
    setScreen(saved.screen ?? { kind: 'kingdom' });
  }, []);

  useEffect(() => {
    if (!activeKnight) {
      window.localStorage.removeItem(STORAGE_KEY);
      return;
    }

    const nextState: SessionState = {
      code: activeKnight.code,
      screen,
      completedRooms,
      answers,
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  }, [activeKnight, screen, completedRooms, answers]);

  const handleLogin = (code: string) => {
    const knight = findKnightByCode(code);
    if (!knight) {
      return false;
    }

    setActiveKnight(knight);
    setScreen({ kind: 'kingdom' });
    return true;
  };

  const handleOpenRoom = (roomId: string) => {
    setScreen({ kind: 'room', roomId });
  };

  const handleSetAnswer = (roomId: string, questionId: string, value: string | string[] | number) => {
    setAnswers((current) => ({
      ...current,
      [`${roomId}.${questionId}`]: value,
    }));
  };

  const handleCompleteRoom = (roomId: string) => {
    setCompletedRooms((current) => (current.includes(roomId) ? current : [...current, roomId]));
    setScreen(roomId === 'council' ? { kind: 'summary' } : { kind: 'kingdom' });
  };

  const handleReturnToKingdom = () => {
    setScreen({ kind: 'kingdom' });
  };

  const currentRoom = screen.kind === 'room' ? findRoom(screen.roomId) : null;

  return (
    <AnimatePresence mode="wait">
      {screen.kind === 'login' || !activeKnight ? (
        <LoginScreen key="login" activeKnight={activeKnight} onLogin={handleLogin} />
      ) : screen.kind === 'kingdom' ? (
        <KingdomScreen
          key="kingdom"
          knight={activeKnight}
          completedRooms={completedRooms}
          onOpenRoom={handleOpenRoom}
        />
      ) : screen.kind === 'room' && currentRoom ? (
        <RoomScreen
          key={currentRoom.id}
          knight={activeKnight}
          room={currentRoom}
          answers={answers}
          completedRooms={completedRooms}
          onBack={handleReturnToKingdom}
          onSetAnswer={handleSetAnswer}
          onComplete={handleCompleteRoom}
        />
      ) : screen.kind === 'summary' ? (
        <SummaryScreen
          key="summary"
          knight={activeKnight}
          answers={answers}
          onReturnToKingdom={handleReturnToKingdom}
        />
      ) : (
        <KingdomScreen
          key="fallback"
          knight={activeKnight}
          completedRooms={completedRooms}
          onOpenRoom={handleOpenRoom}
        />
      )}
    </AnimatePresence>
  );
}
