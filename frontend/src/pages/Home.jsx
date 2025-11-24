import React, { useState } from 'react';
import { Sun, Moon, Radio, TrendingUp, Users, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { useTheme } from '../components/ThemeProvider';
import { moods, songs, rjs, shows } from '../mock';
import MoodSection from './MoodSection';
import RequestSong from './RequestSong';
import Recommendations from './Recommendations';
import MusicPlayer from '../components/MusicPlayer';
import { Toaster } from '../components/ui/toaster';

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [currentView, setCurrentView] = useState('home');
  const [selectedMood, setSelectedMood] = useState(null);
  const [currentSong, setCurrentSong] = useState(null);
  const [playlist, setPlaylist] = useState([]);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    const moodSongs = songs[mood.id];
    setPlaylist(moodSongs);
    setCurrentSong(moodSongs[0]);
    setCurrentSongIndex(0);
    setCurrentView('mood');
  };

  const handleNext = () => {
    if (playlist.length > 0) {
      const nextIndex = (currentSongIndex + 1) % playlist.length;
      setCurrentSongIndex(nextIndex);
      setCurrentSong(playlist[nextIndex]);
    }
  };

  const handlePrevious = () => {
    if (playlist.length > 0) {
      const prevIndex = currentSongIndex === 0 ? playlist.length - 1 : currentSongIndex - 1;
      setCurrentSongIndex(prevIndex);
      setCurrentSong(playlist[prevIndex]);
    }
  };

  const handleSongSelect = (song) => {
    const index = playlist.findIndex(s => s.id === song.id);
    setCurrentSong(song);
    setCurrentSongIndex(index);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-32 transition-colors duration-300">
      <Toaster />
      
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                <Radio className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">MoodFM</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">Your Personalized Radio</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button
                variant={currentView === 'home' ? 'default' : 'ghost'}
                onClick={() => setCurrentView('home')}
                className="hidden sm:flex"
              >
                Home
              </Button>
              <Button
                variant={currentView === 'request' ? 'default' : 'ghost'}
                onClick={() => setCurrentView('request')}
                className="hidden sm:flex"
              >
                Request Song
              </Button>
              <Button
                variant={currentView === 'recommendations' ? 'default' : 'ghost'}
                onClick={() => setCurrentView('recommendations')}
                className="hidden sm:flex"
              >
                For You
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={toggleTheme}
                className="rounded-full"
              >
                {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {currentView === 'home' && (
          <>
            {/* Hero Section */}
            <section className="mb-12">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-8 md:p-12 text-white shadow-xl">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Experience Radio, Reimagined</h2>
                <p className="text-lg md:text-xl mb-6 opacity-90">Ad-free, personalized, and mood-based music just for you</p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                    <Heart className="h-5 w-5" />
                    <span className="font-semibold">Zero Ads</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                    <TrendingUp className="h-5 w-5" />
                    <span className="font-semibold">AI Personalization</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                    <Users className="h-5 w-5" />
                    <span className="font-semibold">Community Driven</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Mood Selection */}
            <section className="mb-12">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">How are you feeling today?</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {moods.map(mood => {
                  const Icon = require('lucide-react')[mood.icon.split('-').map((word, i) => i === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word.charAt(0).toUpperCase() + word.slice(1)).join('')];
                  return (
                    <Card
                      key={mood.id}
                      className={`cursor-pointer hover:scale-105 transition-all duration-300 hover:shadow-lg ${mood.gradient} border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600`}
                      onClick={() => handleMoodSelect(mood)}
                    >
                      <CardContent className="p-6 text-center">
                        <div className={`w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-r ${mood.color} flex items-center justify-center shadow-lg`}>
                          {Icon && <Icon className="h-8 w-8 text-white" />}
                        </div>
                        <h4 className="font-bold text-gray-900 dark:text-white">{mood.name}</h4>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </section>

            {/* Quick Stats */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                    Active Listeners
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">127,543</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Currently tuned in</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-red-500" />
                    Songs Played Today
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">45,892</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Ad-free tracks</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-500" />
                    Song Requests
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">2,341</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">This hour</p>
                </CardContent>
              </Card>
            </section>
          </>
        )}

        {currentView === 'mood' && selectedMood && (
          <MoodSection
            mood={selectedMood}
            songs={songs[selectedMood.id]}
            onBack={() => setCurrentView('home')}
            onSongSelect={handleSongSelect}
            currentSong={currentSong}
          />
        )}

        {currentView === 'request' && (
          <RequestSong onBack={() => setCurrentView('home')} />
        )}

        {currentView === 'recommendations' && (
          <Recommendations onBack={() => setCurrentView('home')} />
        )}
      </main>

      {/* Music Player */}
      {currentSong && (
        <MusicPlayer
          currentSong={currentSong}
          playlist={playlist}
          onNext={handleNext}
          onPrevious={handlePrevious}
        />
      )}
    </div>
  );
}