
import React, { useState, useCallback, useMemo } from 'react';
import type { Brew, UserPreferences } from './types';
import { fetchNewsDigest } from './services/geminiService';
import BrewCard from './components/BrewCard';
import SettingsModal from './components/SettingsModal';
import Spinner from './components/Spinner';
import { SettingsIcon } from './components/icons/SettingsIcon';
import { CoffeeIcon } from './components/icons/CoffeeIcon';

const App: React.FC = () => {
  const [brew, setBrew] = useState<Brew | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [brewTime, setBrewTime] = useState<number>(0);
  const [isBrewSaved, setIsBrewSaved] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [preferences, setPreferences] = useState<UserPreferences>({
    topics: ['AI', 'ML', 'Startups'],
  });

  const handleBrew = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setBrew(null);
    setIsBrewSaved(false); // Reset saved state for new brew
    const startTime = Date.now();

    try {
      const result = await fetchNewsDigest(preferences.topics);
      setBrew(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      const endTime = Date.now();
      setBrewTime(endTime - startTime);
      setIsLoading(false);
    }
  }, [preferences.topics]);

  const handleSaveSettings = (newPreferences: UserPreferences) => {
    setPreferences(newPreferences);
    setIsSettingsOpen(false);
  };

  const handleToggleSave = () => {
    setIsBrewSaved(prev => !prev);
  };
  
  const todayDate = useMemo(() => {
    return new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
  }, []);

  return (
    <div className="flex flex-col h-full bg-gray-900 text-gray-200">
      <header className="flex items-center justify-between p-4 border-b border-gray-700/50">
        <div className="flex items-center gap-3">
          <CoffeeIcon className="w-8 h-8 text-amber-400" />
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Daily Drip
          </h1>
        </div>
        <button
          onClick={() => setIsSettingsOpen(true)}
          className="p-2 rounded-full hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-gray-900"
          aria-label="Open settings"
        >
          <SettingsIcon className="w-6 h-6" />
        </button>
      </header>

      <main className="flex-grow p-4 md:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          {isLoading && (
            <div className="text-center">
              <Spinner />
              <p className="mt-4 text-lg text-gray-400 animate-pulse">Brewing your daily digest...</p>
              <p className="text-sm text-gray-500">This can take up to 30 seconds.</p>
            </div>
          )}
          {error && (
            <div className="p-4 bg-red-900/50 border border-red-700 rounded-lg text-center">
              <h3 className="text-lg font-semibold text-red-300">Brew Failed</h3>
              <p className="mt-2 text-red-400">{error}</p>
            </div>
          )}
          {brew && !isLoading && (
            <BrewCard
              brew={brew}
              brewTime={brewTime}
              isSaved={isBrewSaved}
              onToggleSave={handleToggleSave}
            />
          )}
          {!brew && !isLoading && !error && (
             <div className="text-center pt-16">
                <h2 className="text-3xl font-bold text-white">Your AI & Tech News Digest</h2>
                <p className="mt-2 text-lg text-gray-400">{todayDate}</p>
                <p className="max-w-2xl mx-auto mt-4 text-gray-400">
                    Click the button below to get your personalized summary of today's top stories in AI, Machine Learning, and Startups.
                </p>
             </div>
          )}
        </div>
      </main>

      {!isLoading && (
        <footer className="p-4 bg-gray-900/80 backdrop-blur-sm border-t border-gray-700/50 sticky bottom-0">
          <div className="max-w-4xl mx-auto">
            <button
              onClick={handleBrew}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 py-3 px-6 text-lg font-semibold text-gray-900 bg-amber-400 rounded-lg hover:bg-amber-300 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-amber-500 focus:ring-opacity-50 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:scale-100"
            >
              <CoffeeIcon className="w-6 h-6" />
              <span>Brew Your Daily Drip</span>
            </button>
          </div>
        </footer>
      )}
      
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        preferences={preferences}
        onSave={handleSaveSettings}
      />
    </div>
  );
};

export default App;
