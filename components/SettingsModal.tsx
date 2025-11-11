
import React, { useState, useEffect } from 'react';
import type { UserPreferences } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: UserPreferences;
  onSave: (newPreferences: UserPreferences) => void;
}

const allTopics = ['AI', 'ML', 'Startups', 'Venture Capital', 'Cybersecurity', 'Web3'];

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, preferences, onSave }) => {
  const [selectedTopics, setSelectedTopics] = useState<string[]>(preferences.topics);

  useEffect(() => {
    setSelectedTopics(preferences.topics);
  }, [preferences.topics, isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleTopicToggle = (topic: string) => {
    setSelectedTopics(prev => 
      prev.includes(topic) ? prev.filter(t => t !== topic) : [...prev, topic]
    );
  };

  const handleSave = () => {
    onSave({ topics: selectedTopics });
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in-fast" onClick={onClose}>
      <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-xl w-full max-w-md p-6 m-4" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-white">Settings</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">&times;</button>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold text-gray-300 mb-2">News Topics</h3>
          <p className="text-sm text-gray-400 mb-4">Select at least one topic to brew your digest.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {allTopics.map(topic => (
              <button
                key={topic}
                onClick={() => handleTopicToggle(topic)}
                className={`p-2 rounded-md text-sm font-medium transition-colors text-center ${
                  selectedTopics.includes(topic)
                    ? 'bg-amber-500 text-gray-900 ring-2 ring-amber-300'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md text-sm font-semibold bg-gray-600 hover:bg-gray-500 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={selectedTopics.length === 0}
            className="px-4 py-2 rounded-md text-sm font-semibold text-gray-900 bg-amber-400 hover:bg-amber-300 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
          >
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
