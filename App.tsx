
import React, { useState, useCallback } from 'react';
import type { GameState, PhrasalVerb, Scenario, AchievementId } from './types';
import { ALL_PHRASAL_VERBS, INITIAL_HEARTS, TARGET_CORES } from './constants';
import { generateScenario } from './services/geminiService';
import GameUI from './components/GameUI';
import Achievements from './components/Achievements';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('START');
  const [hearts, setHearts] = useState<number>(INITIAL_HEARTS);
  const [inventory, setInventory] = useState<PhrasalVerb[]>([]);
  const [currentScenario, setCurrentScenario] = useState<Scenario | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; explanation?: string }>({ message: '' });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Hint & Achievement State
  const [hintUsedThisGame, setHintUsedThisGame] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [correctStreak, setCorrectStreak] = useState<number>(0);
  const [unlockedAchievements, setUnlockedAchievements] = useState<AchievementId[]>([]);

  const startGame = useCallback(async () => {
    setHearts(INITIAL_HEARTS);
    setInventory([]);
    setError(null);
    setHintUsedThisGame(false);
    setShowHint(false);
    setCorrectStreak(0);
    setUnlockedAchievements([]);
    setGameState('LOADING');
    setIsLoading(true);

    try {
      const neededCores = ALL_PHRASAL_VERBS.filter(verb => !inventory.includes(verb));
      const scenario = await generateScenario(INITIAL_HEARTS, [], neededCores);
      setCurrentScenario(scenario);
      setGameState('PLAYING');
    } catch (err) {
      setError('Failed to start the quest. The Block Master is busy. Please try again.');
      setGameState('START');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleAnswer = useCallback((selectedKey: string) => {
    if (!currentScenario) return;

    setShowHint(false); // Hide hint after answering

    if (selectedKey === currentScenario.correctAnswerKey) {
      const newInventory = [...inventory, currentScenario.correctPhrasalVerb];
      const newCorrectStreak = correctStreak + 1;
      let newAchievements = [...unlockedAchievements];

      if (inventory.length === 0 && !newAchievements.includes('FIRST_CORE')) {
        newAchievements.push('FIRST_CORE');
      }
      if (newCorrectStreak === 5 && !newAchievements.includes('GRAMMAR_GURU')) {
        newAchievements.push('GRAMMAR_GURU');
      }
      
      setInventory(newInventory);
      setCorrectStreak(newCorrectStreak);
      setFeedback({ message: 'Correct! You\'ve earned a Language Core!' });
      
      if (newInventory.length >= TARGET_CORES) {
        if (!newAchievements.includes('PORTAL_UNLOCKED')) {
          newAchievements.push('PORTAL_UNLOCKED');
        }
        setGameState('WIN');
      } else {
        setGameState('FEEDBACK');
      }
      setUnlockedAchievements(newAchievements);

    } else {
      const newHearts = hearts - 0.5;
      setHearts(newHearts);
      setCorrectStreak(0); // Reset streak on incorrect answer
      setFeedback({ 
        message: 'Incorrect! You took some damage.',
        explanation: `Minecraft Tutorial: ${currentScenario.ruleExplanation}`
      });

      if (newHearts <= 0) {
        setGameState('GAME_OVER');
      } else {
        setGameState('FEEDBACK');
      }
    }
  }, [currentScenario, hearts, inventory, correctStreak, unlockedAchievements]);

  const nextTurn = useCallback(async () => {
    setError(null);
    setGameState('LOADING');
    setIsLoading(true);
    
    try {
        const neededCores = ALL_PHRASAL_VERBS.filter(verb => !inventory.includes(verb));
        const scenario = await generateScenario(hearts, inventory, neededCores);
        setCurrentScenario(scenario);
        setGameState('PLAYING');
    } catch (err) {
        setError('The connection to the Minecraft world is unstable. Please try again.');
        setGameState('FEEDBACK');
    } finally {
        setIsLoading(false);
    }
  }, [hearts, inventory]);

  const handleHint = useCallback(() => {
    if (!hintUsedThisGame) {
      setShowHint(true);
      setHintUsedThisGame(true);
    }
  }, [hintUsedThisGame]);

  return (
    <div className="min-h-screen bg-black/50 flex flex-col items-center justify-center p-4 text-white">
      <GameUI
        gameState={gameState}
        hearts={hearts}
        inventory={inventory}
        scenario={currentScenario}
        feedback={feedback}
        isLoading={isLoading}
        error={error}
        showHint={showHint}
        hintUsedThisGame={hintUsedThisGame}
        onStart={startGame}
        onAnswer={handleAnswer}
        onNext={nextTurn}
        onRestart={startGame}
        onHint={handleHint}
      />
      <Achievements unlockedAchievements={unlockedAchievements} />
    </div>
  );
};

export default App;
