import React from 'react';
import { ArrowLeft, Play, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

export default function MoodSection({ mood, songs, onBack, onSongSelect, currentSong }) {
  const Icon = require('lucide-react')[mood.icon.split('-').map((word, i) => i === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word.charAt(0).toUpperCase() + word.slice(1)).join('')];

  return (
    <div className="animate-in fade-in duration-500">
      <Button
        variant="ghost"
        onClick={onBack}
        className="mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Home
      </Button>

      {/* Mood Header */}
      <div className={`${mood.gradient} rounded-3xl p-8 md:p-12 mb-8 shadow-xl`}>
        <div className="flex items-center gap-4 mb-4">
          <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${mood.color} flex items-center justify-center shadow-lg`}>
            {Icon && <Icon className="h-10 w-10 text-white" />}
          </div>
          <div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">{mood.name} Vibes</h2>
            <p className="text-lg text-gray-700 dark:text-gray-300">Curated for your mood</p>
          </div>
        </div>
      </div>

      {/* Playlist */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Playlist</h3>
        {songs.map((song, index) => (
          <Card
            key={song.id}
            className={`cursor-pointer hover:shadow-lg transition-all duration-300 ${
              currentSong?.id === song.id ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-950' : ''
            }`}
            onClick={() => onSongSelect(song)}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img
                    src={song.imageUrl}
                    alt={song.title}
                    className="w-20 h-20 rounded-lg object-cover shadow-md"
                  />
                  {currentSong?.id === song.id && (
                    <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center animate-pulse">
                        <Play className="h-4 w-4 text-gray-900 ml-1" />
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">#{index + 1}</span>
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white">{song.title}</h4>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">{song.artist}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-sm text-gray-500 dark:text-gray-400">{song.duration}</span>
                    <span className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                      <TrendingUp className="h-4 w-4" />
                      {song.plays.toLocaleString()} plays
                    </span>
                  </div>
                </div>

                <Button
                  size="icon"
                  className="h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSongSelect(song);
                  }}
                >
                  <Play className="h-6 w-6 ml-1" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}