export type AnswerValue = string | string[] | number;

export type GameAnswers = Record<string, AnswerValue | undefined>;

export type ScreenState =
  | { kind: 'login' }
  | { kind: 'kingdom' }
  | { kind: 'room'; roomId: string }
  | { kind: 'summary' };

export type SessionState = {
  code: string;
  screen: ScreenState;
  completedRooms: string[];
  answers: GameAnswers;
};
