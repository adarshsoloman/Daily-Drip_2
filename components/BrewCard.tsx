
import React from 'react';
import type { Brew, Source } from '../types';
import { StarIcon } from './icons/StarIcon';
import { LinkIcon } from './icons/LinkIcon';

interface BrewCardProps {
  brew: Brew;
  brewTime: number;
  isSaved: boolean;
  onToggleSave: () => void;
}

const BrewCard: React.FC<BrewCardProps> = ({ brew, brewTime, isSaved, onToggleSave }) => {
  return (
    <div className="bg-gray-800/50 backdrop-blur-md rounded-xl shadow-lg border border-gray-700/50 p-6 animate-fade-in">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-3xl font-bold text-amber-300">{brew.headline}</h2>
          <p className="text-sm text-gray-400 mt-1">
            Brewed in {(brewTime / 1000).toFixed(2)} seconds
          </p>
        </div>
        <button
          onClick={onToggleSave}
          className={`p-2 rounded-full hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-gray-800 ${isSaved ? 'text-amber-400' : 'text-gray-400 hover:text-amber-400'}`}
          aria-label={isSaved ? "Unsave brew" : "Save brew"}
          aria-pressed={isSaved}
        >
          <StarIcon className={`w-6 h-6 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="space-y-4">
        <ul className="space-y-3 pl-5 list-disc marker:text-amber-400">
          {brew.bullets.map((bullet, index) => (
            <li key={index} className="text-gray-300 leading-relaxed">
              {bullet}
            </li>
          ))}
        </ul>
        
        {brew.highlights && brew.highlights.length > 0 && (
            <div>
                 <h4 className="font-semibold text-gray-400 text-sm tracking-wider uppercase mb-2">Highlights</h4>
                 <div className="space-y-2">
                 {brew.highlights.map((highlight, index) => (
                     <blockquote key={index} className="border-l-4 border-amber-500 pl-4 py-1 text-gray-300 italic">
                         "{highlight}"
                     </blockquote>
                 ))}
                 </div>
            </div>
        )}
        
        {brew.explainers && brew.explainers.length > 0 && (
            <div>
                 <h4 className="font-semibold text-gray-400 text-sm tracking-wider uppercase mb-2">Explainers</h4>
                 <div className="space-y-2">
                 {brew.explainers.map((explainer, index) => (
                     <details key={index} className="bg-gray-900/50 p-3 rounded-lg">
                         <summary className="font-semibold text-amber-300 cursor-pointer">{explainer.topic}</summary>
                         <p className="mt-2 text-gray-400 text-sm">{explainer.summary}</p>
                     </details>
                 ))}
                 </div>
            </div>
        )}

        <div>
          <h4 className="font-semibold text-gray-400 text-sm tracking-wider uppercase mb-2">Sources</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {brew.sources.map((source: Source, index: number) => (
              <a
                key={index}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-2 bg-gray-700/50 rounded-md hover:bg-gray-700 transition-colors group"
              >
                <LinkIcon className="w-4 h-4 text-gray-500 group-hover:text-amber-400 transition-colors flex-shrink-0" />
                <span className="text-sm text-gray-300 truncate" title={source.title}>{source.title}</span>
                <span className="text-xs text-gray-500 ml-auto flex-shrink-0">{source.domain}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase text-gray-500">Tags:</span>
        {brew.tags.map((tag, index) => (
          <span key={index} className="px-2 py-1 text-xs text-cyan-200 bg-cyan-800/50 rounded-full">
            {tag}
          </span>
        ))}
        <span className={`px-2 py-1 text-xs rounded-full ml-auto ${
            brew.sentiment === 'positive' ? 'bg-green-800/50 text-green-200' :
            brew.sentiment === 'negative' ? 'bg-red-800/50 text-red-200' :
            'bg-gray-700 text-gray-300'
        }`}>
            Sentiment: {brew.sentiment}
        </span>
      </div>
    </div>
  );
};

export default BrewCard;
