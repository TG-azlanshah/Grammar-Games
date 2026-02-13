
import React from 'react';
import type { GameState, Scenario, PhrasalVerb } from '../types';
import StatusBar from './StatusBar';
import LoadingSpinner from './LoadingSpinner';

interface GameUIProps {
  gameState: GameState;
  hearts: number;
  inventory: PhrasalVerb[];
  scenario: Scenario | null;
  feedback: { message: string; explanation?: string };
  isLoading: boolean;
  error: string | null;
  showHint: boolean;
  hintUsedThisGame: boolean;
  onStart: () => void;
  onAnswer: (selectedKey: string) => void;
  onNext: () => void;
  onRestart: () => void;
  onHint: () => void;
}

const GameContainer: React.FC<{children: React.ReactNode, title: string}> = ({ children, title }) => (
  <div className="w-full max-w-2xl bg-gray-800/80 border-4 border-gray-500 rounded-lg p-6 shadow-2xl backdrop-blur-sm">
    <h1 className="text-2xl md:text-3xl font-bold mb-4 text-center text-yellow-400 text-shadow">{title}</h1>
    {children}
  </div>
);

const GameButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = (props) => (
  <button
    {...props}
    className="w-full bg-gray-600 hover:bg-green-600 border-2 border-gray-400 hover:border-green-400 text-white font-bold py-3 px-4 rounded-md transition-all duration-200 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
  >
    {props.children}
  </button>
);


const GameUI: React.FC<GameUIProps> = ({
  gameState, hearts, inventory, scenario, feedback, isLoading, error, showHint, hintUsedThisGame,
  onStart, onAnswer, onNext, onRestart, onHint
}) => {
  if (gameState === 'START') {
    return (
      <GameContainer title="Block Master's Quest">
        <p className="text-center mb-6 leading-relaxed">Your mission is to build a Diamond Portal. To activate it, you must find 5 ancient Language Cores. Prove your grammar skills to the Block Master to earn them!</p>
        <GameButton onClick={onStart}>Start the Quest</GameButton>
        {error && <p className="text-red-400 text-center mt-4">{error}</p>}
      </GameContainer>
    );
  }
  
  const renderContent = () => {
    if (isLoading) {
      return <div className="flex justify-center items-center h-64"><LoadingSpinner /></div>;
    }
    
    if (gameState === 'WIN') {
      return (
        <div className="text-center">
          <h2 className="text-2xl text-green-400 mb-4">Portal Activated!</h2>
          <p className="mb-6">You've collected all the Language Cores and mastered the ancient phrases! The Diamond Portal shimmers to life. Your adventure was a success!</p>
          <GameButton onClick={onRestart}>Play Again</GameButton>
        </div>
      );
    }
    
    if (gameState === 'GAME_OVER') {
      return (
        <div className="text-center">
          <h2 className="text-2xl text-red-500 mb-4">Game Over</h2>
          <p className="mb-6">You've run out of hearts. The Minecraft world fades... but a true adventurer never gives up. Ready to try again?</p>
          <GameButton onClick={onRestart}>Try Again</GameButton>
        </div>
      );
    }

    if (gameState === 'FEEDBACK') {
      return (
        <div className="text-center">
            <h2 className={`text-2xl mb-4 ${feedback.explanation ? 'text-red-400' : 'text-green-400'}`}>{feedback.message}</h2>
            {feedback.explanation && <p className="bg-gray-900/50 p-4 rounded-md mb-6 text-yellow-200 border border-yellow-500">{feedback.explanation}</p>}
            <GameButton onClick={onNext}>Continue</GameButton>
            {error && <p className="text-red-400 text-center mt-4">{error}</p>}
        </div>
      );
    }

    if (gameState === 'PLAYING' && scenario) {
      return (
        <div>
          <p className="mb-6 leading-relaxed text-gray-300 italic">"{scenario.narrative}"</p>
          
          {showHint && (
            <div className="bg-blue-900/50 p-4 rounded-md mb-6 border border-blue-400 text-yellow-200 animate-pulse">
                <p className="font-bold mb-2">Minecraft Tutorial:</p>
                <p>{scenario.ruleExplanation}</p>
            </div>
          )}

          <div className="bg-gray-900/50 p-4 rounded-md mb-6 border border-gray-600">
            <p className="text-center text-lg">{scenario.challenge}</p>
          </div>
          <div className="space-y-4">
            {scenario.options.map(opt => (
              <GameButton key={opt.key} onClick={() => onAnswer(opt.key)}>
                {opt.text}
              </GameButton>
            ))}
          </div>
          <div className="mt-6 text-center">
            <button 
              onClick={onHint} 
              disabled={hintUsedThisGame}
              className="bg-yellow-600 hover:bg-yellow-500 border-2 border-yellow-400 text-white font-bold py-2 px-6 rounded-md transition-all duration-200 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:border-gray-500"
              aria-label="Use Hint"
            >
              💡 Use Hint (1 per game)
            </button>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <GameContainer title="The Block Master Speaks...">
      <StatusBar hearts={hearts} inventory={inventory} />
      <div className="mt-6">
        {renderContent()}
      </div>
    </GameContainer>
  );
};

export default GameUI;
