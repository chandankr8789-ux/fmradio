import React, { useState } from 'react';
import { ArrowLeft, Star, Radio as RadioIcon, Mic, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { rjs, shows, moods } from '../mock';
import { toast } from '../hooks/use-toast';

export default function Recommendations({ onBack }) {
  const [preferences, setPreferences] = useState({
    genres: [],
    favoriteRJs: [],
    favoriteShows: []
  });

  const handleFollowRJ = (rjId) => {
    toast({
      title: "Following!",
      description: "You'll get notified when this RJ goes live",
    });
  };

  const handleFollowShow = (showId) => {
    toast({
      title: "Subscribed!",
      description: "You'll be notified about this show",
    });
  };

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

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Personalized For You</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">Discover shows, genres, and RJs based on your preferences</p>
        </div>

        <Tabs defaultValue="rjs" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="rjs">Radio Jockeys</TabsTrigger>
            <TabsTrigger value="shows">Shows</TabsTrigger>
            <TabsTrigger value="genres">Genres</TabsTrigger>
          </TabsList>

          {/* RJs Tab */}
          <TabsContent value="rjs" className="space-y-6">
            <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 border-none shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mic className="h-5 w-5" />
                  Recommended Radio Jockeys
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  Based on your listening history, we think you'll love these RJs!
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {rjs.map(rj => (
                    <Card key={rj.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <img
                            src={rj.image}
                            alt={rj.name}
                            className="w-20 h-20 rounded-full object-cover shadow-md"
                          />
                          <div className="flex-1">
                            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1">{rj.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{rj.specialty}</p>
                            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-500">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span>{rj.followers.toLocaleString()} followers</span>
                            </div>
                          </div>
                        </div>
                        <Button
                          onClick={() => handleFollowRJ(rj.id)}
                          className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                        >
                          Follow
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Shows Tab */}
          <TabsContent value="shows" className="space-y-6">
            <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 border-none shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RadioIcon className="h-5 w-5" />
                  Popular Shows
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  Don't miss out on these trending shows!
                </p>
                <div className="space-y-4">
                  {shows.map(show => (
                    <Card key={show.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2">{show.name}</h3>
                            <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                              <span className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {show.time}
                              </span>
                              <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 rounded-full text-blue-700 dark:text-blue-300 font-semibold">
                                {show.genre}
                              </span>
                            </div>
                            <p className="text-sm text-gray-500 dark:text-gray-500">
                              {show.listeners.toLocaleString()} active listeners
                            </p>
                          </div>
                          <Button
                            onClick={() => handleFollowShow(show.id)}
                            variant="outline"
                          >
                            Subscribe
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Genres Tab */}
          <TabsContent value="genres" className="space-y-6">
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 border-none shadow-xl">
              <CardHeader>
                <CardTitle>Explore Music Genres</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  Discover new music through mood-based genres tailored just for you!
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {moods.map(mood => {
                    const Icon = require('lucide-react')[mood.icon.split('-').map((word, i) => i === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word.charAt(0).toUpperCase() + word.slice(1)).join('')];
                    return (
                      <Card
                        key={mood.id}
                        className={`cursor-pointer hover:scale-105 transition-all duration-300 hover:shadow-lg ${mood.gradient}`}
                      >
                        <CardContent className="p-6 text-center">
                          <div className={`w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-r ${mood.color} flex items-center justify-center shadow-lg`}>
                            {Icon && <Icon className="h-8 w-8 text-white" />}
                          </div>
                          <h4 className="font-bold text-gray-900 dark:text-white mb-2">{mood.name}</h4>
                          <p className="text-xs text-gray-600 dark:text-gray-400">Personalized playlist</p>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}