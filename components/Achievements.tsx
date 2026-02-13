
import React from 'react';
import type { AchievementId } from '../types';
import { ACHIEVEMENTS } from '../achievements';

interface AchievementsProps {
  unlockedAchievements: AchievementId[];
}

const Achievements: React.FC<AchievementsProps> = ({ unlockedAchievements }) => {
  const allAchievements = Object.values(ACHIEVEMENTS);

  if (allAchievements.length === 0) return null;

  return (
    <div className="w-full max-w-2xl bg-gray-900/70 border-2 border-yellow-600 rounded-lg p-4 mt-6 shadow-lg backdrop-blur-sm">
      <h2 className="text-xl font-bold mb-3 text-center text-yellow-400 text-shadow">Achievements</h2>
      <ul className="space-y-2">
        {allAchievements.map(ach => {
          const isUnlocked = unlockedAchievements.includes(ach.id);
          return (
            <li 
              key={ach.id} 
              className={`p-2 rounded-md transition-all duration-500 ${isUnlocked ? 'bg-green-800/50 text-white' : 'bg-gray-700/50 text-gray-400'}`}
              aria-live="polite"
            >
              <p className="font-bold">{isUnlocked ? '✅ Unlocked!' : '🔒 Locked'} - {ach.name}</p>
              <p className="text-sm pl-6">{ach.description}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Achievements;
