import { AudioTrack, SoundFX, MemeQuote, GuestbookEntry } from '../types';

export const YOUTUBE_PLAYLIST_URL = "https://music.youtube.com/playlist?list=PLLk1UJ7BsS5M&si=7v9EEzmQHIJyabQR";
export const YOUTUBE_PLAYLIST_ID = "PLLk1UJ7BsS5M";

export const YOUTUBE_BARAJATRI_VIDEOS = [
  {
    id: 'f19J31XJTh8',
    title: 'Rangabati Heavy Bass Sambalpuri DJ Remix',
    artist: 'DJ Litu Cuttack',
    duration: '04:15'
  },
  {
    id: 'wI8WdKkX6Yw',
    title: 'Sambalpuri Dhol & Mahuri Street Dhamaka',
    artist: 'Sambalpur Express',
    duration: '03:45'
  },
  {
    id: '4T7H5aLzN_8',
    title: 'Rasarkeli Boilani Ultrafast Nagada DJ',
    artist: 'DJ Ramesh Berhampur',
    duration: '03:30'
  },
  {
    id: 'X3Gk7K2j6d4',
    title: 'Aasa Asiba Barajatri Anthem 10000W',
    artist: 'Odia Wedding Band 1998',
    duration: '05:00'
  },
  {
    id: '3JZ_D3ELwOQ',
    title: 'Odia Barajatri Non-Stop DJ Punch Mix',
    artist: 'DJ Muna Rourkela',
    duration: '06:12'
  }
];

export const TRACKS: AudioTrack[] = [
  {
    id: 'track-1',
    title: 'Sambalpuri Dhol & Mahuri Bass Dhamaka',
    artist: 'Litu DJ Cuttack / Sambalpur Express',
    genre: 'Sambalpuri Folk DJ Punch',
    bpm: 138,
    durationSec: 240,
    pattern: 'sambalpuri',
    description: 'High voltage 10000 Watt Dhol-Mahuri procession beat for non-stop street dancing!'
  },
  {
    id: 'track-2',
    title: 'Rangabati Heavy Bass Disco Remix',
    artist: 'Ramesh DJ Berhampur Sound Box',
    genre: 'Odia Retro Folk Disco',
    bpm: 142,
    durationSec: 210,
    pattern: 'rangabati',
    description: 'The everlasting viral Odia anthem that forces everyone onto the road!'
  },
  {
    id: 'track-3',
    title: 'Rasarkeli Boilani Fast Punch',
    artist: 'Muna DJ Rourkela Light & Sound',
    genre: 'Folk Techno Fusion',
    bpm: 145,
    durationSec: 195,
    pattern: 'rasarkeli',
    description: 'Ultrafast tempo Nagada drum beats for Nagin Dance and towel spinning!'
  },
  {
    id: 'track-4',
    title: 'Aasa Asiba Barajatri Anthem',
    artist: 'Grand Odia Wedding Band 1998',
    genre: 'Classic Barajatri Entry',
    bpm: 130,
    durationSec: 280,
    pattern: 'anthem',
    description: 'The classic entry tune when the DJ truck enters the girl\'s Sahi!'
  }
];

export const SOUND_FX_LIST: SoundFX[] = [
  { id: 'horn', name: 'Truck Air Horn', labelOdia: 'ହର୍ଣ୍ଣ (Horn OK)', icon: '🚚', category: 'horn' },
  { id: 'dhol', name: 'Sambalpuri Dhol', labelOdia: 'ଢୋଲ ଧମାକା (Dhol)', icon: '🥁', category: 'percussion' },
  { id: 'mahuri', name: 'Wedding Mahuri', labelOdia: 'ମହୁରୀ (Mahuri)', icon: '🎺', category: 'synth' },
  { id: 'cetti', name: 'Whistle / Cetti', labelOdia: 'ସିଟି (Whistle)', icon: '😙', category: 'fun' },
  { id: 'cracker', name: 'Sutli Cracker', labelOdia: 'ଫଟକା (Cracker)', icon: '💥', category: 'fun' },
  { id: 'nagin', name: 'Nagin Dance Synth', labelOdia: 'ନାଗିନ୍ ଡ୍ୟାନ୍ସ (Nagin)', icon: '🐍', category: 'synth' },
  { id: 'coin', name: 'Paisa Urani', labelOdia: 'ପଇସା ଉଡାଣି (Coin)', icon: '💸', category: 'fun' },
  { id: 'vocal', name: 'DJ Sound Tike!', labelOdia: 'ସାଉଣ୍ଡ ଟିକେ ପଢ଼ା!', icon: '📢', category: 'vocal' },
];

export const RETRO_MEMES: MemeQuote[] = [
  {
    id: 'm1',
    quote: 'Chappal Sambhale! Kaka is doing 360-degree Nagin Dance with a hand towel on his head.',
    odiaQuote: 'ଚପଲ ସମ୍ଭାଳ! କାକା ଗାମୁଛା ମୁଣ୍ଡରେ ବାନ୍ଧି ନାଗିନ୍ ଡ୍ୟାନ୍ସ କରୁଛନ୍ତି!',
    author: 'Barajatri VIP Association',
    tag: 'DANCE WARNING'
  },
  {
    id: 'm2',
    quote: 'Barajatri reached Mandap 3 hours late because DJ truck played Rangabati 18 times on loop!',
    odiaQuote: 'ରଙ୍ଗବତୀ ଗୀତ ବାରମ୍ବାର ବାଜିବାରୁ ବରଯାତ୍ରୀ ମଣ୍ଡପରେ ୩ ଘଣ୍ଟା ଡେରିରେ ପହଞ୍ଚିଲେ!',
    author: 'Mandap Gate Committee',
    tag: 'BREAKING NEWS'
  },
  {
    id: 'm3',
    quote: 'Notice: Mutton Jhola and Rasagola are ready. Please finish dancing on the road first.',
    odiaQuote: 'ସୂଚନା: ମଟନ ଝୋଳ ଓ ରସଗୋଲା ପ୍ରସ୍ତୁତ। ଦୟାକରି ରାସ୍ତାରେ ନାଚ ଶେଷ କରି ଖାଇବାକୁ ଆସନ୍ତୁ।',
    author: 'Groom Uncle (Kaka)',
    tag: 'FOOD ANNOUNCEMENT'
  },
  {
    id: 'm4',
    quote: 'DJ Babu: "If the bass does not shake the windows of Sahi, refund guaranteed!"',
    odiaQuote: 'ଡିଜେ ବାବୁ: "ଯଦି ବେସ୍ ସାହିର ଝରକା ହଲାଇବ ନାହିଁ, ତେବେ ଟଙ୍କା ଫେରସ୍ତ!"',
    author: '10000 Watt Sound Master',
    tag: 'DJ GUARANTEE'
  },
  {
    id: 'm5',
    quote: 'Paisa Urani Protocol: Keep ₹10 notes ready for the children collecting coins in front of DJ truck!',
    odiaQuote: 'ପଇସା ଉଡାଣି ସୂଚନା: ଡିଜେ ଟ୍ରକ୍ ଆଗରେ ଛୋଟ ପିଲାଙ୍କ ପାଇଁ ୧୦ ଟଙ୍କିଆ ନୋଟ୍ ପ୍ରସ୍ତୁତ ରଖନ୍ତୁ!',
    author: 'Sahi Youth Club',
    tag: 'FLOWER & COIN SHOWER'
  }
];

export const INITIAL_GUESTBOOK: GuestbookEntry[] = [
  {
    id: 'g1',
    name: 'Babuna (Cuttack)',
    city: 'Cuttack Choudhury Bazar',
    message: 'Subha Bibaha to Dulha & Dulhan! DJ Sound is killer today, full Sambalpuri mood!',
    sticker: '🥁',
    timestamp: '10 mins ago',
    likes: 42
  },
  {
    id: 'g2',
    name: 'Tuna & Gang',
    city: 'Sambalpur Sahi',
    message: 'Ame Barajatri re asichhu! Nagin Dance is mandatory for everyone today!',
    sticker: '🐍',
    timestamp: '25 mins ago',
    likes: 38
  },
  {
    id: 'g3',
    name: 'Bulu Uncle',
    city: 'Bhubaneswar Unit-4',
    message: 'Mutton Jhola is very tasty! DJ Light Truck is glowing like Las Vegas!',
    sticker: '🍲',
    timestamp: '1 hour ago',
    likes: 55
  }
];

export const NOSTALGIC_PHRASES = [
  "🔥 10000 WATT BASS BOOSTER OPERATING!",
  "🎵 SAMBALPURI DHOL MAHURI DHAMAKA",
  "💃 KAKA NAGIN DANCE IN PROGRESS - PLEASE STAND BACK!",
  "💸 PAISA URANI (MONEY SHOWER) ENABLED!",
  "📢 DJ BABU SOUND TIKE PADHA!",
  "✨ SUBHA BIBAHA - WELCOME BARAJATRI PASSENGERS!",
  "🎆 CLICK FIREWORKS BUTTON FOR DIGITAL CRACKER SHOW!",
  "🎧 PLAYING FROM RETRO YT PLAYLIST - RANGABATI & BARAJATRI SPECIAL"
];
