
export type GameState = 'START' | 'PLAYING' | 'LOADING' | 'FEEDBACK' | 'GAME_OVER' | 'WIN';

export type PhrasalVerb = 'made of' | 'made from' | 'made out of' | 'made with' | 'made in';

export interface Scenario {
  narrative: string;
  challenge: string;
  options: {
    key: string;
    text: string;
  }[];
  correctAnswerKey: string;
  correctPhrasalVerb: PhrasalVerb;
  ruleExplanation: string;
}

export type AchievementId = 'FIRST_CORE' | 'GRAMMAR_GURU' | 'PORTAL_UNLOCKED';

export interface Achievement {
  id: AchievementId;
  name: string;
  description: string;
}
