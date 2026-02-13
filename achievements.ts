
import { Achievement, AchievementId } from './types';

export const ACHIEVEMENTS: Record<AchievementId, Achievement> = {
  'FIRST_CORE': {
    id: 'FIRST_CORE',
    name: 'First Core Collected',
    description: 'Get your first question right.'
  },
  'GRAMMAR_GURU': {
    id: 'GRAMMAR_GURU',
    name: 'Grammar Guru',
    description: 'Get 5 correct answers in a row.'
  },
  'PORTAL_UNLOCKED': {
    id: 'PORTAL_UNLOCKED',
    name: 'Portal Unlocked',
    description: 'Successfully complete the quest.'
  }
};
