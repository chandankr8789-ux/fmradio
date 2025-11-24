import React, { useState } from 'react';
import { ArrowLeft, Send, TrendingUp, ThumbsUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { toast } from '../hooks/use-toast';
import { requestedSongs } from '../mock';

export default function RequestSong({ onBack }) {
  const [songTitle, setSongTitle] = useState('');
  const [artistName, setArtistName] = useState('');
  const [message, setMessage] = useState('');
  const [requestMethod, setRequestMethod] = useState('app');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!songTitle || !artistName) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Request Submitted! 🎵",
      description: `Your request for "${songTitle}" by ${artistName} has been submitted`,
    });

    setSongTitle('');
    setArtistName('');
    setMessage('');
  };

  const handleVote = (songId) => {
    toast({
      title: "Vote Counted!",
      description: "Your vote has been added",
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

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Request Your Favorite Song</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">Let the community decide what plays next!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Request Form */}
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle>Submit Song Request</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Request Method */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    Request via:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <Button
                      type="button"
                      variant={requestMethod === 'app' ? 'default' : 'outline'}
                      onClick={() => setRequestMethod('app')}
                      className="w-full"
                    >
                      App
                    </Button>
                    <Button
                      type="button"
                      variant={requestMethod === 'sms' ? 'default' : 'outline'}
                      onClick={() => setRequestMethod('sms')}
                      className="w-full"
                    >
                      SMS
                    </Button>
                    <Button
                      type="button"
                      variant={requestMethod === 'social' ? 'default' : 'outline'}
                      onClick={() => setRequestMethod('social')}
                      className="w-full"
                    >
                      Social
                    </Button>
                  </div>
                </div>

                {/* Song Title */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Song Title *
                  </label>
                  <Input
                    type="text"
                    value={songTitle}
                    onChange={(e) => setSongTitle(e.target.value)}
                    placeholder="Enter song title"
                    required
                  />
                </div>

                {/* Artist Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Artist Name *
                  </label>
                  <Input
                    type="text"
                    value={artistName}
                    onChange={(e) => setArtistName(e.target.value)}
                    placeholder="Enter artist name"
                    required
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Message (Optional)
                  </label>
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Add a personal message or dedication"
                    rows={3}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  size="lg"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Submit Request
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Trending Requests */}
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Trending Requests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Vote for your favorite requests to help them get played sooner!
              </p>
              <div className="space-y-4">
                {requestedSongs.map(song => (
                  <div
                    key={song.id}
                    className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 dark:text-white">{song.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{song.artist}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                          Requested by {song.requestedBy}
                        </p>
                      </div>
                      <div className="text-center">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleVote(song.id)}
                          className="flex flex-col h-auto py-2 px-3"
                        >
                          <ThumbsUp className="h-4 w-4 mb-1" />
                          <span className="text-xs font-bold">{song.votes}</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  <strong>Pro tip:</strong> Songs with more votes get priority in the queue!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}