// Mock data for FM Radio App

export const moods = [
  {
    id: 1,
    name: "Cheerful",
    icon: "sun",
    color: "from-yellow-400 to-orange-400",
    gradient: "bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950 dark:to-orange-950"
  },
  {
    id: 2,
    name: "Sad",
    icon: "cloud-rain",
    color: "from-blue-400 to-indigo-500",
    gradient: "bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950"
  },
  {
    id: 3,
    name: "Emotional",
    icon: "heart",
    color: "from-pink-400 to-rose-500",
    gradient: "bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-950 dark:to-rose-950"
  },
  {
    id: 4,
    name: "Devotional",
    icon: "church",
    color: "from-amber-400 to-yellow-500",
    gradient: "bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950 dark:to-yellow-950"
  },
  {
    id: 5,
    name: "Energetic",
    icon: "zap",
    color: "from-green-400 to-emerald-500",
    gradient: "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950"
  },
  {
    id: 6,
    name: "Chill",
    icon: "waves",
    color: "from-cyan-400 to-teal-500",
    gradient: "bg-gradient-to-br from-cyan-50 to-teal-50 dark:from-cyan-950 dark:to-teal-950"
  }
];

export const songs = {
  1: [ // Cheerful
    { id: 1, title: "Good Vibes Only", artist: "The Happiness Band", duration: "3:45", plays: 1234, imageUrl: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400", audioUrl: "https://cdn.pixabay.com/audio/2022/03/10/audio_4a1ad84211.mp3" },
    { id: 2, title: "Sunshine Day", artist: "Happy Tunes", duration: "3:20", plays: 987, imageUrl: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400", audioUrl: "https://cdn.pixabay.com/audio/2024/03/18/audio_13a39c9326.mp3" },
    { id: 3, title: "Dancing in the Morning", artist: "Joy Makers", duration: "4:10", plays: 1567, imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400", audioUrl: "https://cdn.pixabay.com/audio/2022/05/13/audio_1e0e049ee9.mp3" },
    { id: 4, title: "Happy Feet", artist: "Upbeat Crew", duration: "3:55", plays: 2341, imageUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400", audioUrl: "https://cdn.pixabay.com/audio/2022/08/02/audio_884fe5c21c.mp3" },
    { id: 5, title: "Smile More", artist: "Positive Vibes", duration: "3:30", plays: 876, imageUrl: "https://images.unsplash.com/photo-1445985543470-41fba5c3144a?w=400", audioUrl: "https://cdn.pixabay.com/audio/2023/10/30/audio_24b08c8bcb.mp3" }
  ],
  2: [ // Sad
    { id: 6, title: "Rainy Days", artist: "Melancholy Souls", duration: "4:20", plays: 2134, imageUrl: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400", audioUrl: "https://cdn.pixabay.com/audio/2022/03/24/audio_c23c9b8e6f.mp3" },
    { id: 7, title: "Tears of Memory", artist: "Emotional Echoes", duration: "3:45", plays: 1876, imageUrl: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=400", audioUrl: "https://cdn.pixabay.com/audio/2023/03/10/audio_6eaa863341.mp3" },
    { id: 8, title: "Lonely Nights", artist: "Blue Mood", duration: "4:05", plays: 1543, imageUrl: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400", audioUrl: "https://cdn.pixabay.com/audio/2022/11/22/audio_a968023d52.mp3" },
    { id: 9, title: "Broken Strings", artist: "Sad Melodies", duration: "3:50", plays: 2987, imageUrl: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400", audioUrl: "https://cdn.pixabay.com/audio/2023/02/28/audio_ac389de2b0.mp3" },
    { id: 10, title: "Fading Memories", artist: "Nostalgic Notes", duration: "4:15", plays: 1234, imageUrl: "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=400", audioUrl: "https://cdn.pixabay.com/audio/2023/09/04/audio_98420bb73c.mp3" }
  ],
  3: [ // Emotional
    { id: 11, title: "Love's Journey", artist: "Heartstrings", duration: "4:30", plays: 3456, imageUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400", audioUrl: "https://cdn.pixabay.com/audio/2022/10/12/audio_24188b530e.mp3" },
    { id: 12, title: "Eternal Bond", artist: "Soulful Sounds", duration: "3:55", plays: 2789, imageUrl: "https://images.unsplash.com/photo-1485579149621-3123dd979885?w=400", audioUrl: "https://cdn.pixabay.com/audio/2024/07/30/audio_c8561ab8eb.mp3" },
    { id: 13, title: "Deep Feelings", artist: "Emotion Wave", duration: "4:10", plays: 2123, imageUrl: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400", audioUrl: "https://cdn.pixabay.com/audio/2023/06/15/audio_c5c3f3cab8.mp3" },
    { id: 14, title: "Heart to Heart", artist: "Passionate Melodies", duration: "3:40", plays: 1987, imageUrl: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400", audioUrl: "https://cdn.pixabay.com/audio/2022/09/19/audio_fd0e9934e5.mp3" },
    { id: 15, title: "Touching Souls", artist: "Tender Notes", duration: "4:25", plays: 2456, imageUrl: "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=400", audioUrl: "https://cdn.pixabay.com/audio/2023/08/01/audio_1882adab6c.mp3" }
  ],
  4: [ // Devotional
    { id: 16, title: "Divine Light", artist: "Spiritual Sounds", duration: "5:20", plays: 4567, imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400", audioUrl: "https://cdn.pixabay.com/audio/2023/01/10/audio_a97bd89f7c.mp3" },
    { id: 17, title: "Sacred Chants", artist: "Peace Makers", duration: "4:45", plays: 3890, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400", audioUrl: "https://cdn.pixabay.com/audio/2022/12/06/audio_be8cb3e312.mp3" },
    { id: 18, title: "Blessing Prayer", artist: "Holy Harmonies", duration: "4:30", plays: 5123, imageUrl: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400", audioUrl: "https://cdn.pixabay.com/audio/2024/02/19/audio_06a53d92ac.mp3" },
    { id: 19, title: "Path of Faith", artist: "Divine Voices", duration: "5:00", plays: 4234, imageUrl: "https://images.unsplash.com/photo-1511300636408-a63a89df3482?w=400", audioUrl: "https://cdn.pixabay.com/audio/2023/05/23/audio_9d8eb4c4a8.mp3" },
    { id: 20, title: "Peaceful Mind", artist: "Calm Spirits", duration: "4:15", plays: 3456, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400", audioUrl: "https://cdn.pixabay.com/audio/2022/07/18/audio_df4e8b7c9f.mp3" }
  ],
  5: [ // Energetic
    { id: 21, title: "Power Up", artist: "Energy Blast", duration: "3:30", plays: 5678, imageUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400", audioUrl: "https://cdn.pixabay.com/audio/2022/06/07/audio_bbf925e9b7.mp3" },
    { id: 22, title: "Adrenaline Rush", artist: "High Voltage", duration: "3:15", plays: 6234, imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400", audioUrl: "https://cdn.pixabay.com/audio/2024/01/15/audio_3c7e5f96d8.mp3" },
    { id: 23, title: "Unstoppable", artist: "Beast Mode", duration: "3:45", plays: 7890, imageUrl: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400", audioUrl: "https://cdn.pixabay.com/audio/2023/04/11/audio_e5f2d98c4a.mp3" },
    { id: 24, title: "Maximum Energy", artist: "Turbo Beats", duration: "3:25", plays: 5432, imageUrl: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400", audioUrl: "https://cdn.pixabay.com/audio/2022/04/27/audio_764b8e6f3d.mp3" },
    { id: 25, title: "Go Hard", artist: "Intense Vibes", duration: "3:50", plays: 6789, imageUrl: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400", audioUrl: "https://cdn.pixabay.com/audio/2023/11/14/audio_5d9e4c8b2a.mp3" }
  ],
  6: [ // Chill
    { id: 26, title: "Lazy Sunday", artist: "Relaxation Zone", duration: "4:00", plays: 3456, imageUrl: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400", audioUrl: "https://cdn.pixabay.com/audio/2022/08/23/audio_c4f2e8b3d6.mp3" },
    { id: 27, title: "Ocean Breeze", artist: "Calm Waters", duration: "4:30", plays: 2987, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400", audioUrl: "https://cdn.pixabay.com/audio/2024/05/08/audio_2b6c8e4f9a.mp3" },
    { id: 28, title: "Smooth Sailing", artist: "Easy Listening", duration: "3:40", plays: 2234, imageUrl: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400", audioUrl: "https://cdn.pixabay.com/audio/2023/07/25/audio_8e2c4f9b3a.mp3" },
    { id: 29, title: "Sunset Vibes", artist: "Chill Nation", duration: "4:15", plays: 3890, imageUrl: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400", audioUrl: "https://cdn.pixabay.com/audio/2022/09/30/audio_4f8c2e3b9d.mp3" },
    { id: 30, title: "Peaceful Moments", artist: "Lounge Masters", duration: "4:05", plays: 2567, imageUrl: "https://images.unsplash.com/photo-1445985543470-41fba5c3144a?w=400", audioUrl: "https://cdn.pixabay.com/audio/2024/06/12/audio_7c9e4f2b8a.mp3" }
  ]
};

export const rjs = [
  { id: 1, name: "DJ Vibes", specialty: "Morning Energy", image: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=300", followers: 12500 },
  { id: 2, name: "RJ Sarah", specialty: "Emotional Connect", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300", followers: 18900 },
  { id: 3, name: "DJ Rhythm", specialty: "Party Beats", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300", followers: 23400 },
  { id: 4, name: "RJ Peace", specialty: "Spiritual Talks", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300", followers: 15600 }
];

export const shows = [
  { id: 1, name: "Morning Motivation", time: "6:00 AM - 9:00 AM", genre: "Talk & Music", listeners: 45000 },
  { id: 2, name: "Drive Time Hits", time: "5:00 PM - 8:00 PM", genre: "Top 40", listeners: 67000 },
  { id: 3, name: "Late Night Feels", time: "10:00 PM - 1:00 AM", genre: "Emotional", listeners: 34000 },
  { id: 4, name: "Weekend Vibes", time: "Sat-Sun 12:00 PM", genre: "Party Mix", listeners: 89000 }
];

export const requestedSongs = [
  { id: 1, title: "Shape of You", artist: "Ed Sheeran", votes: 234, requestedBy: "@musiclover23" },
  { id: 2, title: "Blinding Lights", artist: "The Weeknd", votes: 189, requestedBy: "@vibes_daily" },
  { id: 3, title: "Levitating", artist: "Dua Lipa", votes: 156, requestedBy: "@popfan99" }
];