
import React from 'react';
import type { PhrasalVerb } from '../types';
import { INITIAL_HEARTS, ALL_PHRASAL_VERBS } from '../constants';
import HeartIcon from './HeartIcon';

interface StatusBarProps {
  hearts: number;
  inventory: PhrasalVerb[];
}

const StatusBar: React.FC<StatusBarProps> = ({ hearts, inventory }) => {
  const heartElements = [];
  for (let i = 1; i <= INITIAL_HEARTS; i++) {
    if (hearts >= i) {
      heartElements.push(<HeartIcon key={`heart-full-${i}`} type="full" />);
    } else if (hearts > i - 1) {
      heartElements.push(<HeartIcon key={`heart-half-${i}`} type="half" />);
    } else {
      heartElements.push(<HeartIcon key={`heart-empty-${i}`} type="empty" />);
    }
  }

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center bg-black/30 p-3 rounded-lg border-2 border-gray-600">
      <div className="flex items-center mb-2 sm:mb-0">
        <span className="mr-2 uppercase text-sm">Hearts:</span>
        <div className="flex">{heartElements}</div>
      </div>
      <div className="flex items-center">
        <span className="mr-2 uppercase text-sm">Cores:</span>
        <div className="flex space-x-2">
          {ALL_PHRASAL_VERBS.map(verb => (
            <div
              key={verb}
              title={inventory.includes(verb) ? verb : 'Missing Core'}
              className={`w-6 h-6 rounded-sm border-2 ${
                inventory.includes(verb)
                  ? 'bg-cyan-400 border-cyan-200'
                  : 'bg-gray-700 border-gray-500'
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatusBar;
