import React, { useState, useEffect, useRef } from 'react';
import {
  Trophy,
  Coins,
  Play,
  X,
  ChevronRight,
  RefreshCw,
  Search,
  Check,
  ExternalLink,
  Sliders,
  Plus,
  Calendar,
  Sparkles,
  Info,
  AlertCircle,
  Flame,
  Zap,
  Lock,
  Gift,
  Crown,
  TrendingUp,
  Award,
  Heart,
  Eye,
  Share2,
  Camera,
  Tv,
  Flag,
  Volume2
} from 'lucide-react';
import { PRESS_ITEMS, PressItem } from './data/pressImages';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer
} from 'recharts';

// --- SAFE LOCALSTORAGE ACCESS HELPER ---
const safeLocalStorage = {
  getItem: (key: string): string | null => {
    try {
      return typeof window !== 'undefined' ? localStorage.getItem(key) : null;
    } catch {
      return null;
    }
  },
  setItem: (key: string, value: string): void => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(key, value);
      }
    } catch {
      // Ignored in sandboxed iframes
    }
  },
  removeItem: (key: string): void => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(key);
      }
    } catch {
      // Ignored in sandboxed iframes
    }
  }
};

// --- TYPES ---
interface Horse {
  id: string;
  name: string;
  ageSex: string;
  weight: string;
  trainer: string;
  jockey: string;
  rating: number; // Max 100
  draw: number;   // Gate position
  lastRuns: string;
  oddsWin: number;
  oddsPlace: number;
  oddsSHP: number;
  equipment: string;
  silkColor: string;
  imageUrl: string;
}

interface Race {
  id: string;
  name: string;
  time: string;
  distance: string;
  class: string;
  venueId: string;
  description: string;
  horses: Horse[];
}

interface Venue {
  id: string;
  name: string;
  location: string;
  races: Race[];
}

interface Bet {
  id: string;
  raceId: string;
  raceName: string;
  venueName: string;
  horseId: string;
  horseName: string;
  betType: 'WIN' | 'PLACE' | 'SHP';
  amount: number;
  odds: number;
  status: 'PENDING' | 'WON' | 'LOST';
  payout: number;
  timestamp: string;
}

interface ArchivedRaceResult {
  rank: number;
  horseName: string;
  jockey: string;
  trainer: string;
  silkColor: string;
  draw: number;
}

interface ArchivedRace {
  id: string;
  raceId: string;
  raceName: string;
  venueName: string;
  time: string;
  timestamp: string;
  results: ArchivedRaceResult[];
}

interface LeaderboardUser {
  rank: number;
  name: string;
  earnings: string;
  badge: string;
  isMe?: boolean;
}

// --- CORE DATA CONFIG ---
const VENUES_DATA: Venue[] = [
  {
    id: 'mumbai',
    name: 'Mumbai (Mahalaxmi)',
    location: 'Mahalaxmi Race Course, Mumbai',
    races: [
      {
        id: 'mum-r1',
        name: 'The India Race Classic Sprint Trophy',
        time: '14:30',
        distance: '1200m',
        class: 'Class I / Grade 3',
        venueId: 'mumbai',
        description: 'A lightning-fast sprint on the main turf. Keep an eye on fast gated horses.',
        horses: [
          { id: 'h1', name: 'Northern Lights', ageSex: '5y g', weight: '58.5kg', trainer: 'Pesi Shroff', jockey: 'P. Trevor', rating: 92, draw: 3, lastRuns: '1 2 1 3', oddsWin: 2.1, oddsPlace: 1.3, oddsSHP: 1.7, equipment: 'Blk, ts', silkColor: 'from-amber-400 to-amber-600', imageUrl: '/images/white_horse_sunset.png' },
          { id: 'h2', name: 'Synthesis', ageSex: '6y h', weight: '56.0kg', trainer: 'S. Padmanabhan', jockey: 'Suraj Narredu', rating: 94, draw: 5, lastRuns: '3 1 2 1', oddsWin: 3.4, oddsPlace: 1.5, oddsSHP: 2.2, equipment: 'nb, ts', silkColor: 'from-blue-500 to-indigo-600', imageUrl: '/images/paint_horse_gallop.png' },
          { id: 'h3', name: 'Knotty Charmer', ageSex: '4y c', weight: '54.5kg', trainer: 'Prasanna Kumar', jockey: 'S. Saqlain', rating: 88, draw: 1, lastRuns: '4 2 1 5', oddsWin: 5.2, oddsPlace: 2.0, oddsSHP: 3.5, equipment: 'Blk, nb', silkColor: 'from-emerald-500 to-teal-700', imageUrl: '/images/white_horse_autumn.png' },
          { id: 'h4', name: 'Imperial Blue', ageSex: '5y g', weight: '53.0kg', trainer: 'Robert Foley', jockey: 'A. Sandesh', rating: 85, draw: 4, lastRuns: '3 3 4 2', oddsWin: 7.5, oddsPlace: 2.5, oddsSHP: 4.8, equipment: 'ts', silkColor: 'from-red-500 to-rose-700', imageUrl: '/images/black_horse_surf.png' },
          { id: 'h5', name: 'Mojito', ageSex: '5y h', weight: '55.0kg', trainer: 'A. M. Jadhav', jockey: 'N. S. Parmar', rating: 87, draw: 2, lastRuns: '2 4 3 1', oddsWin: 8.0, oddsPlace: 2.8, oddsSHP: 5.2, equipment: 'Blk, ts', silkColor: 'from-purple-500 to-fuchsia-700', imageUrl: '/images/jockey_closeup.png' }
        ]
      },
      {
        id: 'mum-r2',
        name: 'The Indian 1000 Guineas (Grade 1)',
        time: '15:45',
        distance: '1600m',
        class: 'Grade 1 / 3-Year-Old Fillies',
        venueId: 'mumbai',
        description: 'The spectacular classic mile for elite fillies. Prestigious stakes event.',
        horses: [
          { id: 'h6', name: 'Jamari', ageSex: '3y f', weight: '57.0kg', trainer: 'Pesi Shroff', jockey: 'P. Trevor', rating: 96, draw: 4, lastRuns: '1 1 2 1', oddsWin: 1.8, oddsPlace: 1.2, oddsSHP: 1.5, equipment: 'none', silkColor: 'from-yellow-400 to-teal-500', imageUrl: '/images/white_horse_sunset.png' },
          { id: 'h7', name: 'Scylla', ageSex: '3y f', weight: '57.0kg', trainer: 'S. Narredu', jockey: 'Yash Narredu', rating: 89, draw: 2, lastRuns: '3 2 1 4', oddsWin: 4.2, oddsPlace: 1.7, oddsSHP: 2.8, equipment: 'Blk, ts', silkColor: 'from-pink-500 to-purple-600', imageUrl: '/images/paint_horse_gallop.png' },
          { id: 'h8', name: 'Tehani', ageSex: '3y f', weight: '57.0kg', trainer: 'Dominic Coady', jockey: 'A. Sandesh', rating: 86, draw: 1, lastRuns: '5 4 1 2', oddsWin: 6.5, oddsPlace: 2.2, oddsSHP: 4.0, equipment: 'ts', silkColor: 'from-cyan-400 to-blue-600', imageUrl: '/images/white_horse_autumn.png' },
          { id: 'h9', name: 'Aurelie', ageSex: '3y f', weight: '57.0kg', trainer: 'Dallas Todywalla', jockey: 'C. S. Jodha', rating: 84, draw: 3, lastRuns: '2 3 4 5', oddsWin: 9.0, oddsPlace: 3.0, oddsSHP: 6.0, equipment: 'Blk', silkColor: 'from-orange-500 to-red-600', imageUrl: '/images/black_horse_surf.png' }
        ]
      }
    ]
  },
  {
    id: 'bangalore',
    name: 'Bangalore Turf Club',
    location: 'Race Course Road, Bengaluru',
    races: [
      {
        id: 'blr-r1',
        name: 'The Kingfisher Ultra Derby Bangalore (Gr 1)',
        time: '16:15',
        distance: '2400m',
        class: 'Grade I Classics',
        venueId: 'bangalore',
        description: 'The ultimate test of stamina and speed. A grueling 2400 meters distance.',
        horses: [
          { id: 'h10', name: 'Enabler', ageSex: '4y c', weight: '57.0kg', trainer: 'B. Suresh', jockey: 'Yash Narredu', rating: 95, draw: 3, lastRuns: '1 1 1 2', oddsWin: 2.0, oddsPlace: 1.25, oddsSHP: 1.6, equipment: 'ts, nb', silkColor: 'from-amber-500 to-red-600', imageUrl: '/images/white_horse_sunset.png' },
          { id: 'h11', name: 'Knotty Legend', ageSex: '4y c', weight: '57.0kg', trainer: 'Prasanna Kumar', jockey: 'S. Saqlain', rating: 91, draw: 2, lastRuns: '2 1 3 1', oddsWin: 3.6, oddsPlace: 1.6, oddsSHP: 2.5, equipment: 'Blk', silkColor: 'from-sky-400 to-indigo-600', imageUrl: '/images/paint_horse_gallop.png' },
          { id: 'h12', name: 'Prana', ageSex: '4y g', weight: '57.0kg', trainer: 'S. Padmanabhan', jockey: 'Suraj Narredu', rating: 93, draw: 5, lastRuns: '1 3 1 1', oddsWin: 4.5, oddsPlace: 1.8, oddsSHP: 3.0, equipment: 'ts', silkColor: 'from-stone-500 to-orange-700', imageUrl: '/images/white_horse_autumn.png' },
          { id: 'h13', name: 'Chamonix', ageSex: '5y g', weight: '58.5kg', trainer: 'Pesi Shroff', jockey: 'P. Trevor', rating: 87, draw: 1, lastRuns: '4 2 5 1', oddsWin: 7.0, oddsPlace: 2.4, oddsSHP: 4.5, equipment: 'Blk, ts', silkColor: 'from-violet-500 to-zinc-800', imageUrl: '/images/black_horse_surf.png' }
        ]
      }
    ]
  },
  {
    id: 'pune',
    name: 'Pune Race Course',
    location: 'Cantonment, Pune',
    races: [
      {
        id: 'pun-r1',
        name: 'The Pune Derby (Grade I)',
        time: '16:30',
        distance: '2000m',
        class: 'Grade I Classics',
        venueId: 'pune',
        description: 'The jewel of the Pune monsoon season. Fast track with tight turns.',
        horses: [
          { id: 'h15', name: 'Synthesis', ageSex: '3y c', weight: '56.0kg', trainer: 'S. Padmanabhan', jockey: 'Suraj Narredu', rating: 94, draw: 4, lastRuns: '1 2 1 1', oddsWin: 2.3, oddsPlace: 1.35, oddsSHP: 1.9, equipment: 'ts', silkColor: 'from-emerald-400 to-blue-600', imageUrl: '/images/paint_horse_gallop.png' },
          { id: 'h16', name: 'Golden Rule', ageSex: '3y c', weight: '56.0kg', trainer: 'Trainer J.E.', jockey: 'Yash Narredu', rating: 88, draw: 2, lastRuns: '4 1 3 2', oddsWin: 4.0, oddsPlace: 1.8, oddsSHP: 2.8, equipment: 'Blk, ts', silkColor: 'from-amber-400 to-red-500', imageUrl: '/images/white_horse_sunset.png' },
          { id: 'h17', name: 'Capital Gain', ageSex: '3y g', weight: '56.0kg', trainer: 'D. Todywalla', jockey: 'P. Trevor', rating: 85, draw: 3, lastRuns: '2 5 2 1', oddsWin: 6.0, oddsPlace: 2.2, oddsSHP: 4.0, equipment: 'Blk', silkColor: 'from-pink-500 to-rose-600', imageUrl: '/images/white_horse_autumn.png' }
        ]
      }
    ]
  }
];

const LEADERBOARD_DATA: LeaderboardUser[] = [
  { rank: 1, name: 'Vikram Grover', earnings: '₹8,45,200', badge: 'Legends of Turf' },
  { rank: 2, name: 'Ananya Sharma', earnings: '₹5,12,000', badge: 'Professional Punter' },
  { rank: 3, name: 'Piyush S.', earnings: '₹4,82,500', badge: 'Derby Sovereign', isMe: true },
  { rank: 4, name: 'Rohan Deshmukh', earnings: '₹3,90,400', badge: 'Odds Master' },
  { rank: 5, name: 'Kushal Singhania', earnings: '₹2,75,000', badge: 'Sturdy Steward' },
];

// Deterministic horse stats generator for Recharts Radar Chart
const getHorseRadarStats = (horse: Horse) => {
  // 1. Form rating is horse.rating
  const formRating = horse.rating;

  // 2. Speed formula: base rating with offset from weight and draw
  const weightNum = parseFloat(horse.weight) || 55.0;
  // Lighter weight and higher rating = slightly faster
  const speed = Math.round(Math.min(100, Math.max(60, horse.rating + (58 - weightNum) * 1.5 + (6 - horse.draw) * 0.5)));

  // 3. Stamina: higher weight means higher stamina capacity, also influenced by name hash for variety
  const nameSum = horse.name.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const stamina = Math.round(Math.min(100, Math.max(60, 75 + (weightNum - 53) * 2 + (nameSum % 11))));

  // 4. Consistency: derived from last runs
  const runs = horse.lastRuns.split(' ');
  const firstsCount = runs.filter(r => r === '1').length;
  const topThreesCount = runs.filter(r => r === '1' || r === '2' || r === '3').length;
  const consistency = Math.round(Math.min(100, Math.max(50, 60 + (firstsCount * 10) + (topThreesCount * 5) + (nameSum % 7))));

  // 5. Gate Acceleration (Gate Break): draw-dependent
  // Draw 1-3 generally have better rail acceleration, but higher rating jockeys manage it nicely too
  const gateAcceleration = Math.min(100, Math.max(55, 85 - (horse.draw * 3) + (horse.rating % 10)));

  return [
    { subject: 'Form Rating', value: formRating },
    { subject: 'Speed Index', value: speed },
    { subject: 'Stamina', value: stamina },
    { subject: 'Consistency', value: consistency },
    { subject: 'Gate Break', value: gateAcceleration }
  ];
};

export default function App() {
  // --- STATE SYSTEM ---
  const [selectedVenueId, setSelectedVenueId] = useState<string>('mumbai');
  const [selectedRaceId, setSelectedRaceId] = useState<string>('mum-r1');
  const [playerBalance, setPlayerBalance] = useState<number>(50000); // practice money
  const [selectedHorseId, setSelectedHorseId] = useState<string>('h1');
  const [betType, setBetType] = useState<'WIN' | 'PLACE' | 'SHP'>('WIN');
  const [betAmount, setBetAmount] = useState<number>(1000);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Live Simulation state
  const skipSimulationRef = useRef<boolean>(false);
  const [isRaceSimulating, setIsRaceSimulating] = useState<boolean>(false);
  const [simulationProgress, setSimulationProgress] = useState<Record<string, number>>({});
  const [commentaryLine, setCommentaryLine] = useState<string>('The runners are being guided into the stalls...');
  const [raceWinnerId, setRaceWinnerId] = useState<string | null>(null);
  const [racePlacedIds, setRacePlacedIds] = useState<string[]>([]);
  const [showCelebration, setShowCelebration] = useState<boolean>(false);
  const [celebrationDetails, setCelebrationDetails] = useState<{ won: boolean; amount: number; message: string } | null>(null);

  // Gamification & shop state
  const [activeTab, setActiveTab] = useState<'races' | 'ledger' | 'leaderboard' | 'shop' | 'guide' | 'press'>('races');
  const [level, setLevel] = useState<number>(3);
  const [xp, setXp] = useState<number>(450);
  const [turfCoins, setTurfCoins] = useState<number>(8500); 
  const [dailyStreak, setDailyStreak] = useState<number>(5);
  const [streakClaimed, setStreakClaimed] = useState<boolean>(false);
  const [vipPrivilege, setVipPrivilege] = useState<boolean>(false);
  const [secretGuideUnlocked, setSecretGuideUnlocked] = useState<boolean>(false);
  const [oddsBoosterCount, setOddsBoosterCount] = useState<number>(0);
  const [activeOddsBooster, setActiveOddsBooster] = useState<boolean>(false);
  const [showTicketModal, setShowTicketModal] = useState<boolean>(false);

  // Press & Interactive Photos state (50 beautiful images)
  const [pressFeed, setPressFeed] = useState<PressItem[]>(() => {
    return PRESS_ITEMS.map(item => {
      const claimedKey = `claimed_${item.id}`;
      const likedKey = `liked_${item.id}`;
      const isClaimed = safeLocalStorage.getItem(claimedKey) === 'true';
      const isLiked = safeLocalStorage.getItem(likedKey) === 'true';
      return {
        ...item,
        bonusClaimed: isClaimed,
        likes: isLiked ? item.likes + 1 : item.likes
      };
    });
  });
  const [pressCategoryFilter, setPressCategoryFilter] = useState<'all' | 'horses' | 'paddock' | 'stables' | 'spectators' | 'victory'>('all');
  const [pressSearchQuery, setPressSearchQuery] = useState<string>('');

  const handleLikePressItem = (id: string) => {
    setPressFeed(prev => prev.map(item => {
      if (item.id === id) {
        const likedKey = `liked_${id}`;
        const hasLiked = safeLocalStorage.getItem(likedKey) === 'true';
        if (hasLiked) {
          safeLocalStorage.removeItem(likedKey);
          return { ...item, likes: item.likes - 1 };
        } else {
          safeLocalStorage.setItem(likedKey, 'true');
          return { ...item, likes: item.likes + 1 };
        }
      }
      return item;
    }));
  };

  const handleClaimPressBonus = (id: string, amount: number) => {
    const claimedKey = `claimed_${id}`;
    if (safeLocalStorage.getItem(claimedKey) === 'true') return;

    safeLocalStorage.setItem(claimedKey, 'true');
    setTurfCoins(prev => prev + amount);
    setXp(prev => {
      const nextXp = prev + 50;
      if (nextXp >= 1000) {
        setLevel(l => l + 1);
        return nextXp - 1000;
      }
      return nextXp;
    });

    setPressFeed(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, bonusClaimed: true };
      }
      return item;
    }));

    setCelebrationDetails({
      won: true,
      amount: amount,
      message: `Scanning verified Paddock Photo successful! You have collected +${amount} Turf Coins and +50 XP bonus!`
    });
    setShowCelebration(true);
  };

  // Bets logs
  const [betsHistory, setBetsHistory] = useState<Bet[]>([
    {
      id: 'pre-bet-1',
      raceId: 'mum-r1',
      raceName: 'The India Race Classic Sprint Trophy',
      venueName: 'Mumbai (Mahalaxmi)',
      horseId: 'h2',
      horseName: 'Synthesis',
      betType: 'WIN',
      amount: 2000,
      odds: 3.4,
      status: 'WON',
      payout: 6800,
      timestamp: 'Today, 11:15'
    },
    {
      id: 'pre-bet-2',
      raceId: 'mum-r1',
      raceName: 'The India Race Classic Sprint Trophy',
      venueName: 'Mumbai (Mahalaxmi)',
      horseId: 'h4',
      horseName: 'Imperial Blue',
      betType: 'PLACE',
      amount: 1500,
      odds: 2.5,
      status: 'LOST',
      payout: 0,
      timestamp: 'Today, 11:32'
    }
  ]);

  const [challenges, setChallenges] = useState([
    { id: 'c1', title: 'Mahalaxmi Club Guest', description: 'Wager at Mumbai Mahalaxmi races.', target: 1, current: 1, rewardCoins: 500, rewardXp: 150, claimed: true },
    { id: 'c2', title: 'SHP Strategist', description: 'Place a Second Horse Pool (SHP) hedging bet.', target: 1, current: 0, rewardCoins: 800, rewardXp: 250, claimed: false },
    { id: 'c3', title: 'Sovereign Sprint Win', description: 'Secure 2 winning horse payouts.', target: 2, current: 1, rewardCoins: 1200, rewardXp: 400, claimed: false }
  ]);

  const [badges, setBadges] = useState([
    { id: 'b1', name: 'Turf Pioneer', description: 'Locked your very first wager.', category: 'Wagering', unlocked: true },
    { id: 'b2', name: 'Derby Sovereign', description: 'Win on a horse with form rating of 92+ Index.', category: 'Strategy', unlocked: true },
    { id: 'b3', name: 'High Flyer', description: 'Own more than ₹100,000 practice bankroll.', category: 'Wealth', unlocked: false }
  ]);

  const [raceArchive, setRaceArchive] = useState<ArchivedRace[]>([
    {
      id: 'arch-1',
      raceId: 'mum-r1',
      raceName: 'The India Race Classic Sprint Trophy',
      venueName: 'Mumbai (Mahalaxmi)',
      time: '14:30',
      timestamp: 'Today, 11:15',
      results: [
        { rank: 1, horseName: 'Synthesis', jockey: 'Suraj Narredu', trainer: 'S. Padmanabhan', silkColor: 'from-blue-500 to-indigo-600', draw: 5 },
        { rank: 2, horseName: 'Northern Lights', jockey: 'P. Trevor', trainer: 'Pesi Shroff', silkColor: 'from-amber-400 to-amber-600', draw: 3 },
        { rank: 3, horseName: 'Knotty Charmer', jockey: 'S. Saqlain', trainer: 'Prasanna Kumar', silkColor: 'from-emerald-500 to-teal-700', draw: 1 }
      ]
    },
    {
      id: 'arch-2',
      raceId: 'mum-r2',
      raceName: 'The Indian 1000 Guineas (Grade 1)',
      venueName: 'Mumbai (Mahalaxmi)',
      time: '15:45',
      timestamp: 'Yesterday, 16:30',
      results: [
        { rank: 1, horseName: 'Jamari', jockey: 'P. Trevor', trainer: 'Pesi Shroff', silkColor: 'from-yellow-400 to-teal-500', draw: 4 },
        { rank: 2, horseName: 'Scylla', jockey: 'Yash Narredu', trainer: 'S. Narredu', silkColor: 'from-pink-500 to-purple-600', draw: 2 },
        { rank: 3, horseName: 'Tehani', jockey: 'A. Sandesh', trainer: 'Dominic Coady', silkColor: 'from-cyan-400 to-blue-600', draw: 1 }
      ]
    }
  ]);

  // Derived Values
  const selectedVenue = VENUES_DATA.find(v => v.id === selectedVenueId) || VENUES_DATA[0];
  const selectedRace = selectedVenue.races.find(r => r.id === selectedRaceId) || selectedVenue.races[0];
  const selectedHorse = selectedRace.horses.find(h => h.id === selectedHorseId) || selectedRace.horses[0];

  // Live Position Rankings based on current real-time course progress
  const liveLeaders = [...selectedRace.horses]
    .map(h => {
      const progress = simulationProgress[h.id] || 0;
      const bet = betsHistory.find(b => b.raceId === selectedRace.id && b.horseId === h.id && b.status === "PENDING");
      return { horse: h, progress, bet };
    })
    .sort((a, b) => b.progress - a.progress);

  const pendingStakes = betsHistory.filter(b => b.status === 'PENDING').reduce((acc, curr) => acc + curr.amount, 0);

  // Auto select default race when venue changes
  useEffect(() => {
    if (selectedVenue.races.length > 0) {
      setSelectedRaceId(selectedVenue.races[0].id);
      setSelectedHorseId(selectedVenue.races[0].horses[0].id);
    }
  }, [selectedVenueId]);

  // --- ACTIONS ---
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const handleDeposit = () => {
    setPlayerBalance(prev => prev + 10000);
    showToast('Topup Successful: Backed with ₹10,000 practice funds!');
  };

  const addXP = (amount: number) => {
    setXp((prev) => {
      const next = prev + amount;
      if (next >= 1000) {
        setLevel(current => {
          const nextLevel = current + 1;
          setTurfCoins(coins => coins + nextLevel * 1000);
          showToast(`🏆 level UP! Reached prestige tier ${nextLevel}. Earned +${nextLevel * 1000} Turf Coins!`);
          return nextLevel;
        });
        return next % 1000;
      }
      return next;
    });
  };

  const handlePlaceBet = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRaceSimulating) {
      showToast('⚠️ A live race is already running! Please wait.');
      return;
    }
    if (betAmount <= 0) {
      showToast('❌ Please specify a valid stake amount.');
      return;
    }
    if (betAmount > playerBalance) {
      showToast('❌ Insufficient bankroll balance. Top up above.');
      return;
    }

    let baseOdds = 1.0;
    if (betType === 'WIN') baseOdds = selectedHorse.oddsWin;
    else if (betType === 'PLACE') baseOdds = selectedHorse.oddsPlace;
    else if (betType === 'SHP') baseOdds = selectedHorse.oddsSHP;

    let finalOdds = baseOdds;
    if (activeOddsBooster) {
      finalOdds = parseFloat((baseOdds + 0.50).toFixed(2));
      setActiveOddsBooster(false);
      setOddsBoosterCount(o => Math.max(0, o - 1));
    }

    const newBet: Bet = {
      id: 'bet-' + Date.now(),
      raceId: selectedRace.id,
      raceName: selectedRace.name,
      venueName: selectedVenue.name,
      horseId: selectedHorse.id,
      horseName: selectedHorse.name,
      betType,
      amount: betAmount,
      odds: finalOdds,
      status: 'PENDING',
      payout: 0,
      timestamp: 'Just now'
    };

    setPlayerBalance(prev => prev - betAmount);
    setBetsHistory(prev => [newBet, ...prev]);
    addXP(100);
    setTurfCoins(prev => prev + 150);

    // challenges progress logic
    if (betType === 'SHP') {
      setChallenges(prev => prev.map(c => c.id === 'c2' ? { ...c, current: Math.min(c.target, c.current + 1) } : c));
    }

    showToast(`💰 Locked: Supported ${selectedHorse.name} with ₹${betAmount.toLocaleString()} at ${finalOdds} multiplier odds.`);
  };

  const handleCancelBet = (betId: string) => {
    const bet = betsHistory.find(b => b.id === betId);
    if (bet && bet.status === 'PENDING') {
      setPlayerBalance(prev => prev + bet.amount);
      setBetsHistory(prev => prev.filter(b => b.id !== betId));
      showToast(`Refunded ₹${bet.amount.toLocaleString()} practice stakes.`);
    }
  };

  // --- DERBY TRACK SIMULATION ENGINE ---
  const startSimulation = () => {
    const pendingCount = betsHistory.filter(b => b.raceId === selectedRace.id && b.status === 'PENDING').length;
    if (pendingCount === 0) {
      showToast('⚠️ Please lock in a target wager slip on at least one runner to start!');
      return;
    }

    skipSimulationRef.current = false;
    setIsRaceSimulating(true);
    setRaceWinnerId(null);
    setRacePlacedIds([]);
    setSimulationProgress({});

    const initialMap: Record<string, number> = {};
    selectedRace.horses.forEach(h => {
      initialMap[h.id] = 0;
    });

    let currentProgress = { ...initialMap };
    setCommentaryLine('🔔 They are loaded and gates fly open! Off they dash!');

    const interval = setInterval(() => {
      let fastestProgress = -1;
      let leadingHorseId = '';

      selectedRace.horses.forEach(h => {
        if (currentProgress[h.id] >= 100) return;

        // compute weights based on rating form (80 - 100 rating scale)
        const ratingFactor = (h.rating - 80) / 10; 
        const velocity = skipSimulationRef.current 
          ? 100 
          : (Math.random() * 6 + 3 + ratingFactor);
        const newProgress = Math.min(100, currentProgress[h.id] + velocity);
        currentProgress[h.id] = parseFloat(newProgress.toFixed(1));

        if (currentProgress[h.id] > fastestProgress) {
          fastestProgress = currentProgress[h.id];
          leadingHorseId = h.id;
        }
      });

      setSimulationProgress({ ...currentProgress });

      // Live runner position logs
      const leader = selectedRace.horses.find(h => h.id === leadingHorseId);
      if (leader && fastestProgress > 20 && fastestProgress < 95) {
        if (fastestProgress >= 30 && fastestProgress < 50) {
          setCommentaryLine(`🏇 400m Mark: ${leader.name} takes control of the rails under tight hold!`);
        } else if (fastestProgress >= 50 && fastestProgress < 75) {
          setCommentaryLine(`⚡ Head stretch: ${leader.name} is pacing with brilliant action!`);
        } else if (fastestProgress >= 75) {
          setCommentaryLine(`🔥 Home turn: The crowd is roaring! ${leader.name} is fighting off rivals down the straight line!`);
        }
      }

      const allFinished = selectedRace.horses.every(h => currentProgress[h.id] >= 100);
      if (allFinished) {
        clearInterval(interval);
        
        // determine rankings based on completion steps
        const sortedRunners = [...selectedRace.horses].sort((a,b) => {
          return currentProgress[b.id] - currentProgress[a.id]; // in this tiny step all reached 100, sort by raw progress
        });

        // Resolve real randomized order
        const finishOrder = [...selectedRace.horses]
          .map(h => ({ id: h.id, score: Math.random() * 20 + h.rating }))
          .sort((a,b) => b.score - a.score)
          .map(item => item.id);

        const winId = finishOrder[0];
        const secondId = finishOrder[1];
        const placeIds = finishOrder.slice(0, 3);

        setRaceWinnerId(winId);
        setRacePlacedIds(finishOrder);

        // Record the completed race in the Archive
        const topThreeResults = finishOrder.slice(0, 3).map((horseId, idx) => {
          const horse = selectedRace.horses.find(h => h.id === horseId)!;
          return {
            rank: idx + 1,
            horseName: horse.name,
            jockey: horse.jockey,
            trainer: horse.trainer,
            silkColor: horse.silkColor,
            draw: horse.draw
          };
        });

        const newArchivedRace: ArchivedRace = {
          id: 'arch-' + Date.now(),
          raceId: selectedRace.id,
          raceName: selectedRace.name,
          venueName: selectedVenue.name,
          time: selectedRace.time,
          timestamp: 'Just now',
          results: topThreeResults
        };

        setRaceArchive(prev => [newArchivedRace, ...prev]);

        const winnerHorse = selectedRace.horses.find(h => h.id === winId);
        setCommentaryLine(`🏆 RESULT: 1st ${winnerHorse?.name}, 2nd ${selectedRace.horses.find(h=>h.id===secondId)?.name}!`);

        // Compute results payouts
        let totalReturn = 0;
        let playedCount = 0;
        let wonAny = false;

        const evaluated = betsHistory.map(b => {
          if (b.raceId === selectedRace.id && b.status === 'PENDING') {
            playedCount += b.amount;
            let didWin = false;

            if (b.betType === 'WIN' && b.horseId === winId) didWin = true;
            else if (b.betType === 'PLACE' && placeIds.includes(b.horseId)) didWin = true;
            else if (b.betType === 'SHP' && b.horseId === secondId) didWin = true;

            const payout = didWin ? Math.round(b.amount * b.odds) : 0;
            if (didWin) {
              totalReturn += payout;
              wonAny = true;
            }

            return {
              ...b,
              status: (didWin ? 'WON' : 'LOST') as 'WON' | 'LOST',
              payout
            };
          }
          return b;
        });

        setBetsHistory(evaluated);

        if (playedCount > 0) {
          if (wonAny) {
            setPlayerBalance(prev => prev + totalReturn);
            addXP(250);
            setTurfCoins(c => c + 400);

            // badge checks
            if (playerBalance + totalReturn >= 100000) {
              setBadges(prev => prev.map(bg => bg.id === 'b3' ? { ...bg, unlocked: true } : bg));
            }
            // progress wins challenge
            setChallenges(prev => prev.map(c => c.id === 'c3' ? { ...c, current: Math.min(c.target, c.current + 1) } : c));

            setCelebrationDetails({
              won: true,
              amount: totalReturn,
              message: `🎉 Marvelous! Your backing payouts returned +₹${totalReturn.toLocaleString()} practice bankroll directly. (+250 XP, +400 Turf Coins)`
            });
          } else {
            addXP(50);
            setCelebrationDetails({
              won: false,
              amount: 0,
              message: `Better luck next time! The runners missed the placing slots. You still earned +50 Consolation XP.`
            });
          }
          setShowCelebration(true);
        }
        setIsRaceSimulating(false);
      }
    }, 180);
  };

  // Filter horse runners
  const filteredHorses = selectedRace.horses.filter(h =>
    h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.jockey.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#080b12] text-[#f1f5f9] font-sans antialiased flex flex-col justify-between">
      
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#0c101b] border-b border-[#212b40]/80 px-4 py-3 shadow-md" id="app-header">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#a3e635] flex items-center justify-center text-[#080d12]">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 leading-none">
                <span className="text-[9px] text-[#a3e635] font-mono font-bold tracking-widest uppercase">DERBY PRACTICE</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635] animate-pulse"></span>
              </div>
              <h1 className="text-sm font-black font-display text-white uppercase tracking-wider">
                INDIARACE <span className="text-[#a3e635]">PREMIER</span>
              </h1>
            </div>
          </div>

          {/* Centered Salesforce-like Capsule Pills */}
          <div className="bg-[#151b2a] border border-[#232f48] rounded-full p-1 flex gap-1 overflow-x-auto max-w-full scrollbar-none">
            {[
              { id: 'races', label: 'Race Center' },
              { id: 'ledger', label: 'Wager Logs' },
              { id: 'press', label: '📷 Paddock Press' },
              { id: 'shop', label: 'Booster Store' },
              { id: 'leaderboard', label: 'Rankings' },
              { id: 'guide', label: 'Turf Manual' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#a3e635] text-[#080d12] shadow-sm font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Quick Stats Banner */}
          <div className="flex items-center gap-3">
            <div className="bg-[#121927] border border-[#212b40] rounded-lg px-2.5 py-1 text-center font-mono text-[10px]">
              <span className="text-slate-400 block text-[8px] leading-none uppercase">LEVEL</span>
              <span className="font-extrabold text-[#a3e635]">LV {level}</span>
            </div>
            <div className="bg-[#121927] border border-[#212b40] rounded-lg px-2.5 py-1 text-center font-mono text-[10px]">
              <span className="text-slate-400 block text-[8px] leading-none uppercase">TURF COINS</span>
              <span className="font-bold text-white">{turfCoins.toLocaleString()}</span>
            </div>
            <button
              onClick={handleDeposit}
              className="px-3 py-1.5 bg-white/10 hover:bg-white/15 text-white border border-white/10 rounded-lg text-xs font-bold font-mono transition-colors flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Top-Up
            </button>
          </div>

        </div>
      </header>

      {/* TOAST SYSTEM */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#121927] border-l-4 border-[#a3e635] shadow-2xl p-4.5 rounded-r-xl flex items-center gap-3 text-xs max-w-sm animate-slide-in-right">
          <Zap className="w-5 h-5 text-[#a3e635] shrink-0" />
          <span className="text-slate-200 font-medium">{toast}</span>
        </div>
      )}

      {/* MAIN CONTAINER */}
      <main className="flex-1 max-w-7xl mx-auto px-4 py-6 w-full space-y-6">

        {/* METRIC BLOCK GRID (Salesforce style header statistics) */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {/* Metric Card 1: Active Stakes */}
          <div className="bg-[#111624] border border-[#202b41] rounded-2xl p-4.5 flex flex-col justify-between min-h-[142px] shadow-lg transition-transform hover:scale-[1.01] duration-200">
            <div>
              <span className="text-slate-400 text-[10px] uppercase tracking-wider font-semibold font-mono block">Active Stakes</span>
              <p className="text-2xl font-black font-mono text-white mt-1.5">
                ₹{pendingStakes.toLocaleString()}
              </p>
            </div>
            <div className="flex items-center gap-2 pt-2.5 border-t border-slate-800/60 mt-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635] animate-pulse" />
              <span className="text-[10px] text-[#a3e635] font-mono uppercase font-black">
                {betsHistory.filter(b=>b.status==='PENDING').length} Slips Pending
              </span>
            </div>
          </div>

          {/* Metric Card 2: Practice Wallet Balance */}
          <div className="bg-[#111624] border border-[#202b41] rounded-2xl p-4.5 flex flex-col justify-between min-h-[142px] shadow-lg transition-transform hover:scale-[1.01] duration-200">
            <div>
              <span className="text-slate-400 text-[10px] uppercase tracking-wider font-semibold font-mono block">Punting Balance</span>
              <p className="text-2xl font-black font-mono text-[#a3e635] mt-1.5">
                ₹{playerBalance.toLocaleString()}
              </p>
            </div>
            <div className="flex items-center gap-1.5 pt-2.5 border-t border-slate-800/60 text-[10px] text-slate-400 font-mono mt-auto">
              <Flame className="w-3.5 h-3.5 text-orange-500 fill-current animate-bounce" style={{ animationDuration: '3s' }} />
              <span>{dailyStreak} Day Punting Streak</span>
            </div>
          </div>

          {/* Metric Card 3: Prestige XP progress bar */}
          <div className="bg-[#111624] border border-[#202b41] rounded-2xl p-4.5 flex flex-col justify-between min-h-[142px] shadow-lg transition-transform hover:scale-[1.01] duration-200">
            <div>
              <span className="text-slate-400 text-[10px] uppercase tracking-wider font-semibold font-mono block">Prestige Upgrades</span>
              <p className="text-xl font-black font-mono text-white mt-1.5 uppercase tracking-wide truncate">
                Scout Tier
              </p>
            </div>
            <div className="pt-2.5 border-t border-slate-800/60 mt-auto space-y-2">
              <div className="w-full bg-slate-800/80 h-1 rounded-full overflow-hidden border border-slate-700/30">
                <div className="bg-[#a3e635] h-full rounded-full transition-all duration-500" style={{ width: `${(xp/1000)*100}%` }} />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-slate-400 leading-none">
                <span>{xp}/1,000 XP</span>
                <span className="text-[#a3e635] font-bold">LV {level}</span>
              </div>
            </div>
          </div>

          {/* Metric Card 4: Turf Coins */}
          <div className="bg-[#111624] border border-[#202b41] rounded-2xl p-4.5 flex flex-col justify-between min-h-[142px] shadow-lg transition-transform hover:scale-[1.01] duration-200">
            <div>
              <span className="text-slate-400 text-[10px] uppercase tracking-wider font-semibold font-mono block">Loyalty Turf Coins</span>
              <p className="text-2xl font-black font-mono text-white mt-1.5">
                {turfCoins.toLocaleString()} <span className="text-xs text-slate-400 font-sans font-normal">TC</span>
              </p>
            </div>
            <div className="flex justify-between items-center pt-2.5 border-t border-slate-800/60 mt-auto min-h-[20px]">
              <span className="text-[10px] text-slate-400 font-mono hover:text-[#a3e635] hover:underline cursor-pointer transition-all duration-150" onClick={() => setActiveTab('shop')}>
                Visit catalog store →
              </span>
              {vipPrivilege && (
                <span className="text-[8px] bg-yellow-500/20 text-yellow-400 font-bold px-1.5 py-0.5 rounded uppercase font-mono tracking-wider animate-pulse">
                  ★ VIP Club
                </span>
              )}
            </div>
          </div>

        </section>

        {/* CONTROLLER HEADS FOR FILTER & ACTIVE DROP VALUE */}
        {activeTab === 'races' && (
          <section className="bg-[#121927] border border-[#212b40]/60 p-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Filter pills */}
            <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto scrollbar-none">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold shrink-0">Club Venues:</span>
              <div className="flex gap-1.5 overflow-x-auto scrollbar-none">
                {VENUES_DATA.map(v => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVenueId(v.id)}
                    className={`py-1.5 px-3.5 rounded-lg text-xs font-bold uppercase transition-all cursor-pointer shrink-0 ${
                      selectedVenueId === v.id
                        ? 'bg-white/10 text-white border border-white/20'
                        : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    {v.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Select Race dropdown representation inside pills */}
            <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto scrollbar-none">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold font-mono shrink-0">Today's Races:</span>
              <div className="flex gap-1 overflow-x-auto max-w-sm scrollbar-none">
                {selectedVenue.races.map((r, i) => (
                  <button
                    key={r.id}
                    onClick={() => setSelectedRaceId(r.id)}
                    className={`py-1 px-2.5 rounded-md text-[10px] font-bold uppercase tracking-wider border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      selectedRaceId === r.id
                        ? 'bg-[#a3e635] text-[#080d12] border-[#a3e635]'
                        : 'bg-[#151d2f]/60 border-slate-700/40 text-slate-300 hover:text-white'
                    }`}
                  >
                    R{i + 1} ({r.time})
                  </button>
                ))}
              </div>
            </div>

            {/* Quick search */}
            <div className="relative w-full md:w-56 shrink-0">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search runners / jockey..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#151c2c] border border-slate-700/50 rounded-lg py-1.5 pl-8 pr-3 text-xs text-white outline-hidden placeholder-slate-500 focus:border-slate-500"
              />
            </div>

          </section>
        )}

        {/* RACES TAB VIEW */}
        {activeTab === 'races' && (
          <>
            {/* ACTIVE DERBY TRACK HERO BANNER */}
            <div className="relative overflow-hidden rounded-3xl border border-[#202b41] shadow-2xl bg-slate-950 mb-6 group">
              {/* Background Image with blur & dark gradient overlay */}
              <div className="absolute inset-0">
                <img
                  src={
                    selectedVenueId === 'mumbai'
                      ? "/images/turf_action.png"
                      : selectedVenueId === 'bangalore'
                      ? "/images/jockey_closeup.png"
                      : "/images/paint_horse_gallop.png"
                  }
                  alt={selectedVenue.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-35 filter brightness-90 saturate-120 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0c101b] via-[#0c101b]/65 to-[#0e1423]/90" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080b12] to-transparent" />
              </div>

              {/* Banner Contents */}
              <div className="relative p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 min-h-[160px]">
                <div className="space-y-2 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] bg-[#a3e635] text-slate-950 px-2.5 py-0.5 rounded-full font-mono font-extrabold uppercase tracking-widest animate-pulse">
                      Live Track Feed
                    </span>
                    <span className="text-xs text-[#a3e635] font-mono font-bold">• {selectedRace.name}</span>
                  </div>
                  <h3 className="text-xl md:text-3xl font-extrabold font-display uppercase tracking-wide text-white">
                    {selectedVenue.name}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-350 leading-relaxed font-sans max-w-lg">
                    Experiencing premium grade tracks in {selectedVenue.location}. Track conditions: <span className="text-[#a3e635] font-semibold">Dry Turf / Perfect Penetrometer 3.1</span>. Watch jockeys and pedigree riders lock positions!
                  </p>
                </div>

                {/* Status Board */}
                <div className="bg-[#0c101b]/85 backdrop-blur-md border border-[#202b41] rounded-2xl p-4 min-w-[200px] font-mono text-center shrink-0 space-y-1">
                  <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Race Schedule</span>
                  <span className="text-2xl font-black text-[#a3e635] block leading-none">{selectedRace.time} PM</span>
                  <span className="text-[9px] text-slate-400 block border-t border-slate-800/80 pt-1 mt-1 font-bold">
                    {selectedRace.distance} • {selectedRace.class}
                  </span>
                </div>
              </div>
            </div>

            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            
            {/* LEFT: READABLE WHITE CARD LIST OF RUNNERS (Salesforce styled light contrast) */}
            <div className="lg:col-span-2 bg-white text-slate-900 rounded-3xl p-5.5 shadow-xl border border-slate-100 flex flex-col space-y-4">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[10px] bg-slate-100 text-slate-800 font-bold px-2 py-0.5 rounded-md uppercase tracking-wider font-mono">
                    {selectedVenue.name} Class Track
                  </span>
                  <h2 className="text-lg font-black font-display tracking-tight uppercase text-slate-900 mt-1">
                    Scheduled Runners Pool List
                  </h2>
                </div>
                <div className="text-right text-[10px] text-slate-500 font-mono">
                  Distance: <strong className="text-slate-800">{selectedRace.distance}</strong> | Miler: <strong className="text-slate-800">{selectedRace.class}</strong>
                </div>
              </div>

              {/* Race Desc */}
              <p className="text-xs text-slate-600 italic bg-slate-50/70 p-3 rounded-lg border border-slate-100 font-medium">
                🎯 Track details: {selectedRace.description}
              </p>

              {/* Runners List elements styled beautifully */}
              <div className="space-y-2.5">
                {filteredHorses.length === 0 ? (
                  <p className="text-center py-7 text-xs text-slate-400 font-mono">No matching runners in current filter.</p>
                ) : (
                  filteredHorses.map(horse => {
                    const isSelected = selectedHorseId === horse.id;
                    return (
                      <div
                        key={horse.id}
                        onClick={() => setSelectedHorseId(horse.id)}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer grid grid-cols-1 md:grid-cols-12 items-start md:items-center gap-4 ${
                          isSelected
                            ? 'bg-[#121927]/5 border-[#121927] shadow-sm'
                            : 'bg-white border-slate-200/80 hover:bg-slate-50/50'
                        }`}
                      >
                        {/* Left Info: draw avatar name breed */}
                        <div className="flex items-center gap-3 col-span-1 md:col-span-4 min-w-0">
                          {/* Horse Profile Avatar */}
                          <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-slate-200/85 shrink-0 shadow-xs bg-slate-50">
                            <img
                              src={horse.imageUrl}
                              alt={horse.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                            />
                            <span className="absolute bottom-0 right-0 bg-slate-900/90 text-white text-[7.5px] font-mono font-bold px-1 rounded-sm leading-normal">
                              G{horse.draw}
                            </span>
                          </div>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="text-sm font-bold text-slate-900 leading-snug truncate">{horse.name}</h4>
                              <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-tr ${horse.silkColor} border border-slate-200 shrink-0`} title={`Jockey Silk: ${horse.silkColor}`} />
                              <span className="text-[9px] font-mono text-slate-500 bg-slate-100 px-1 py-0.2 rounded uppercase shrink-0">
                                {horse.equipment}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-500 uppercase font-mono max-w-sm truncate mt-0.5">
                              {horse.ageSex} • {horse.weight}
                            </p>
                          </div>
                        </div>

                        {/* Mid Info: jockey Trainer last runs */}
                        <div className="text-xs col-span-1 md:col-span-3 min-w-0">
                          <p className="font-semibold text-slate-800 truncate">Jockey: {horse.jockey}</p>
                          <p className="text-[10px] text-slate-500 truncate">Tr: {horse.trainer}</p>
                        </div>

                        {/* Ratings */}
                        <div className="col-span-1 md:col-span-2 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <span className="text-xs font-bold font-mono text-slate-800">{horse.rating} Rating</span>
                          </div>
                          <p className="text-[9px] font-mono text-slate-450">Runs: {horse.lastRuns}</p>
                        </div>

                        {/* Odds Badge cluster */}
                        <div className="flex gap-1 font-mono text-[10px] self-start md:self-auto flex-wrap col-span-1 md:col-span-2">
                          <span className="bg-[#121927] text-[#a3e635] px-1.5 py-0.5 rounded font-bold" title="WIN Odds multiplier">
                            W <strong>{horse.oddsWin}x</strong>
                          </span>
                          <span className="bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded border border-slate-200" title="PLACE Odds multiplier">
                            P <strong>{horse.oddsPlace}x</strong>
                          </span>
                          <span className="bg-slate-50 text-slate-500 px-1.5 py-0.5 rounded border border-slate-200" title="SHP Odds multiplier">
                            S <strong>{horse.oddsSHP}x</strong>
                          </span>
                        </div>

                        {/* Check marker */}
                        <div className="col-span-1 md:col-span-1 flex md:justify-end">
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-slate-900 border-slate-900 text-white' : 'border-slate-300 text-transparent'
                          }`}>
                            <Check size={11} className="stroke-[3]" />
                          </div>
                        </div>

                      </div>
                    );
                  })
                )}
              </div>

              {secretGuideUnlocked && (
                <div className="bg-amber-50 rounded-xl p-3 border border-amber-100 text-[11px] text-amber-800 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 shrink-0 mt-0.5 animate-pulse" />
                  <div>
                    <span className="font-bold">Elite Form Metrics Active</span>: Advanced speed formulas estimate high-draw capability on dry turf. Recommended: Synthesis has shown 94 Index strength on fast turns.
                  </div>
                </div>
              )}

            </div>

            {/* RIGHT: DARK DETAILS SLIP CARD & simulator preview (Salesforce styled details panel) */}
            <div className="space-y-6">
              
              {/* SLIP */}
              <div className="bg-[#10141d] border border-[#1d2432] rounded-3xl p-5 shadow-2xl relative" id="bet-panel">
                <span className="absolute top-0 right-0 bg-[#a3e635] text-[#080d12] text-[9px] px-3 py-0.5 rounded-bl-xl font-bold font-mono tracking-widest uppercase">
                  Wager Slip
                </span>

                <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider font-mono border-b border-[#212b40]/60 pb-2.5 mb-4">
                  Runner Details & Selection
                </h3>

                <form onSubmit={handlePlaceBet} className="space-y-4">
                  
                   {/* Runner summary with majestic image header */}
                  <div className="space-y-3">
                    <div className="relative aspect-video rounded-xl overflow-hidden border border-[#212b40] shadow-lg">
                      <img
                        src={selectedHorse.imageUrl}
                        alt={selectedHorse.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0c101b] via-[#0c101b]/40 to-transparent" />
                      <div className="absolute bottom-2 left-2.5 right-2.5 flex items-end justify-between">
                        <div>
                          <span className="text-[7.5px] bg-[#a3e635] text-slate-950 px-1.5 py-0.2 rounded font-extrabold uppercase font-mono tracking-wider">
                            DRAW G{selectedHorse.draw}
                          </span>
                          <h4 className="text-sm font-black font-display uppercase tracking-wide text-white mt-0.5 leading-none">
                            {selectedHorse.name}
                          </h4>
                        </div>
                        <span className="text-[8.5px] font-mono text-slate-300 bg-slate-950/80 px-1.5 py-0.5 rounded border border-slate-800">
                          {selectedHorse.ageSex}
                        </span>
                      </div>
                    </div>

                    <div className="bg-[#151c2c] border border-slate-700/40 rounded-xl p-3">
                      <span className="text-[9px] text-slate-400 uppercase block font-mono">Trainer & Jockey:</span>
                      <p className="text-xs text-white font-bold font-sans mt-0.5">Jockey: {selectedHorse.jockey}</p>
                      <p className="text-[10px] text-slate-450 font-mono mt-0.5">Trainer: {selectedHorse.trainer} | Lane gateDraw #{selectedHorse.draw}</p>
                    </div>
                  </div>

                  {/* Pool type selector */}
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-2 font-mono">
                      1. Select betting Category Pool:
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { type: 'WIN', multiplier: selectedHorse.oddsWin, label: 'WIN' },
                        { type: 'PLACE', multiplier: selectedHorse.oddsPlace, label: 'Place' },
                        { type: 'SHP', multiplier: selectedHorse.oddsSHP, label: 'SHP' }
                      ].map(p => (
                        <button
                          key={p.type}
                          type="button"
                          onClick={() => setBetType(p.type as any)}
                          className={`py-2 px-1 rounded-xl text-center border font-mono text-[11px] transition-all cursor-pointer ${
                            betType === p.type
                              ? 'bg-[#a3e635] text-[#080d12] border-[#a3e635] font-black'
                              : 'bg-transparent border-slate-700 text-slate-300 hover:bg-white/5'
                          }`}
                        >
                          {p.label} <span className="block text-[8px] font-bold opacity-80">{p.multiplier}x</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Stake values */}
                  <div>
                    <div className="flex justify-between items-center mb-1 text-[10px] text-slate-400 font-mono">
                      <span>2. Enter Stake amount:</span>
                      <span>Wallet: ₹{playerBalance.toLocaleString()}</span>
                    </div>

                    <div className="relative">
                      <span className="absolute left-3 top-2 text-xs font-mono font-bold text-slate-400">₹</span>
                      <input
                        type="number"
                        min="100"
                        step="100"
                        value={betAmount}
                        onChange={(e) => setBetAmount(parseInt(e.target.value) || 0)}
                        className="w-full bg-[#151c2c] border border-slate-700/60 rounded-xl py-2 pl-7 pr-3 font-mono text-sm text-white focus:border-slate-500 outline-hidden"
                      />
                    </div>

                    <div className="grid grid-cols-4 gap-1 mt-1.5">
                      {[500, 1000, 2000, 5000].map(v => (
                        <button
                          key={v}
                          type="button"
                          className="py-1 text-[9px] font-mono bg-white/5 hover:bg-white/10 text-white border border-slate-700/40 rounded-sm"
                          onClick={() => setBetAmount(v)}
                        >
                          +₹{v}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Booster Option if stocked */}
                  {oddsBoosterCount > 0 && (
                    <div className="bg-gradient-to-r from-[#17223b] to-[#121927] border border-[#213253] rounded-xl p-2.5 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
                        <span className="text-[10px] text-slate-200 font-mono">Stocked Odds booster (+0.50x)</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveOddsBooster(prev => !prev)}
                        className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase shrink-0 tracking-wide ${
                          activeOddsBooster ? 'bg-[#a3e635] text-[#080d12]' : 'bg-white/10 text-white'
                        }`}
                      >
                        {activeOddsBooster ? 'ON' : 'APPLY'}
                      </button>
                    </div>
                  )}

                  {/* Potential Returns info */}
                  <div className="bg-slate-800/15 border border-slate-800/80 p-3 rounded-xl text-xs space-y-1">
                    <div className="flex justify-between text-slate-400">
                      <span>Odds multiplier:</span>
                      <span className="font-mono text-white font-bold">
                        {(() => {
                          const odds = betType === 'WIN' ? selectedHorse.oddsWin : betType === 'PLACE' ? selectedHorse.oddsPlace : selectedHorse.oddsSHP;
                          return activeOddsBooster ? `${odds}x + 0.50x = ${(odds+0.50).toFixed(2)}x` : `${odds}x`;
                        })()}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Practice Stakes:</span>
                      <span className="font-mono text-white">₹{betAmount.toLocaleString()}</span>
                    </div>
                    <div className="border-t border-slate-800/60 my-2 pt-2.5"></div>
                    <div className="flex justify-between font-bold text-sm">
                      <span className="text-slate-200">EST PAYOUT:</span>
                      <span className="font-mono text-[#a3e635]">
                        ₹{Math.round(betAmount * (
                          (betType === 'WIN' ? selectedHorse.oddsWin : betType === 'PLACE' ? selectedHorse.oddsPlace : selectedHorse.oddsSHP) +
                          (activeOddsBooster ? 0.50 : 0)
                        )).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#a3e635] hover:bg-[#b5f543] text-[#080d12] font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-transform"
                  >
                    LOCK TURF WAGER 💰
                  </button>

                </form>
              </div>

              {/* RUNNER STATS RADAR VISUALIZER */}
              <div className="bg-[#10141d] border border-[#1d2432] rounded-3xl p-5 shadow-2xl relative">
                <span className="absolute top-0 right-0 bg-[#a3e635]/10 text-[#a3e635] text-[8px] px-2.5 py-0.5 rounded-bl-lg font-mono font-bold tracking-wider uppercase">
                  Statistical Tracker
                </span>
                <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider font-mono border-b border-[#212b40]/60 pb-2 mb-4">
                  Runner Analytics Radar
                </h3>

                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[9px] text-slate-400 font-mono block">ANALOG METRICS:</span>
                      <h4 className="text-sm font-bold text-white uppercase">{selectedHorse.name}</h4>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] text-slate-400 font-mono block">RATING INDEX:</span>
                      <span className="text-xs text-[#a3e635] font-black font-mono">{selectedHorse.rating}</span>
                    </div>
                  </div>

                  {/* Recharts Radar Chart */}
                  <div className="w-full h-52 flex items-center justify-center bg-slate-950/45 rounded-2xl border border-slate-900 overflow-hidden py-1">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="65%" data={getHorseRadarStats(selectedHorse)}>
                        <PolarGrid stroke="#212b40" />
                        <PolarAngleAxis 
                          dataKey="subject" 
                          tick={{ fill: '#94a3b8', fontSize: 9, fontWeight: 500 }}
                        />
                        <PolarRadiusAxis 
                          angle={30} 
                          domain={[0, 100]} 
                          tick={{ fill: '#475569', fontSize: 7 }}
                          stroke="transparent"
                        />
                        <Radar
                          name={selectedHorse.name}
                          dataKey="value"
                          stroke="#a3e635"
                          fill="#a3e635"
                          fillOpacity={0.3}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Explanatory Indicators */}
                  <div className="grid grid-cols-2 gap-2 text-[9px] bg-slate-950/20 p-2.5 rounded-xl border border-slate-900/60 font-mono">
                    <div className="flex flex-col">
                      <span className="text-[#a3e635] font-bold">🎯 Form: {selectedHorse.rating}</span>
                      <span className="text-slate-500 text-[8px]">Base power handicap</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sky-400 font-bold">⚡ Speed: {getHorseRadarStats(selectedHorse)[1].value}</span>
                      <span className="text-slate-500 text-[8px]">Est. track velocities</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-amber-400 font-bold">💪 Stamina: {getHorseRadarStats(selectedHorse)[2].value}</span>
                      <span className="text-slate-500 text-[8px]">Energy endurance rate</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-purple-400 font-bold">📈 Consistency: {getHorseRadarStats(selectedHorse)[3].value}</span>
                      <span className="text-slate-500 text-[8px]">Stability over runs</span>
                    </div>
                    <div className="col-span-2 flex justify-between pt-1 border-t border-slate-900/40">
                      <span className="text-emerald-400 font-bold">🚦 Gate Break: {getHorseRadarStats(selectedHorse)[4].value}</span>
                      <span className="text-slate-500 text-[8px] self-center">Stall response</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* INTEGRATED LIVE DERBY PREVIEW AND RUNS SIMULATOR */}
              <div className="bg-[#10141d] border border-[#1d2432] rounded-3xl p-5 shadow-2xl relative">
                <span className="absolute top-0 right-0 bg-[#161a23] text-slate-400 text-[8px] px-2.5 py-0.5 rounded-bl-lg font-mono border-l border-b border-slate-800">
                  Isomorphic lanes
                </span>
                <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider font-mono border-b border-[#212b40]/60 pb-2 mb-3">
                  Integrated Race Stream Track
                </h3>

                {/* Lanes racing tracker view */}
                <div className="bg-[#0b0c10] rounded-xl p-3.5 space-y-4 border border-slate-800/55">
                  {selectedRace.horses.map(horse => {
                    const progress = simulationProgress[horse.id] || 0;
                    const betOnThis = betsHistory.find(b => b.raceId === selectedRace.id && b.horseId === horse.id && b.status === 'PENDING');
                    return (
                      <div key={horse.id} className="relative z-10 flex items-center gap-2">
                        <div className="w-10 flex-shrink-0 flex items-center gap-1 font-mono text-[9px] text-slate-400">
                          <span>G{horse.draw}</span>
                          <div className={`w-4 h-4 rounded-full bg-gradient-to-tr ${horse.silkColor} border border-white/10 shrink-0`} />
                        </div>

                        {/* Track lane line background container */}
                        <div className="flex-1 bg-slate-900/60 border border-slate-800/60 h-7.5 rounded-lg relative overflow-hidden flex items-center">
                          <div
                            style={{ left: `${progress * 0.82}%` }}
                            className="absolute z-10 top-0 bottom-0 flex items-center transition-all duration-150 ease-out"
                          >
                            <div className="relative flex items-center gap-1 animate-bounce shrink-0">
                              <div className={`w-5 h-5 rounded-full p-0.5 bg-slate-950 border-2 ${betOnThis ? 'border-[#a3e635]' : 'border-slate-705'}`}>
                                <img 
                                  src={horse.imageUrl} 
                                  alt={horse.name}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full rounded-full object-cover"
                                />
                              </div>
                              <span className="text-[10px] hidden sm:inline">🏇</span>
                              {betOnThis && (
                                <span className="absolute -top-2 -left-1 bg-pink-500 text-white font-mono text-[5px] px-0.5 rounded leading-none scale-100 uppercase tracking-widest font-black">
                                  {betOnThis.betType}
                                </span>
                              )}
                            </div>
                          </div>
                          
                          {/* Finish mark post */}
                          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-red-650 border-l border-slate-705 animate-pulse" />
                        </div>

                        <div className="w-10 text-right shrink-0 text-[10px] font-mono">
                          {isRaceSimulating ? (
                            <span className="text-slate-300 font-bold">{Math.floor(progress)}%</span>
                          ) : raceWinnerId ? (
                            racePlacedIds.indexOf(horse.id) === 0 ? (
                              <span className="text-[#a3e635] font-display font-extrabold text-[9px]">1st</span>
                            ) : racePlacedIds.indexOf(horse.id) === 1 ? (
                              <span className="text-slate-300 text-[9px]">2nd</span>
                            ) : racePlacedIds.indexOf(horse.id) === 2 ? (
                              <span className="text-slate-400 text-[9px]">3rd</span>
                            ) : (
                              <span className="text-slate-500 text-[9px]">Out</span>
                            )
                          ) : (
                            <span className="text-slate-500 text-[8px] uppercase font-bold">Ready</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Commentary bar log */}
                <div className="mt-4 bg-[#141b2a] border border-slate-850 p-3 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-inner">
                  <div className="max-w-[70%]">
                    <span className="text-[8px] text-slate-400 uppercase tracking-widest font-mono font-bold block mb-0.5">COMMENTARY:</span>
                    <p className="text-[11px] text-slate-300 italic font-medium">{commentaryLine}</p>
                  </div>
                  <button
                    onClick={startSimulation}
                    disabled={isRaceSimulating}
                    className="py-2.5 px-4 bg-[#a3e635] hover:bg-[#b0f23d] disabled:opacity-40 disabled:pointer-events-none text-[#080d12] font-black text-[10px] uppercase tracking-wider rounded-lg flex items-center gap-1"
                  >
                    {isRaceSimulating ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Play className="w-3 h-3 fill-current" />}
                    <span>Spin track</span>
                  </button>
                </div>
              </div>

            </div>

          </section>
          </>
        )}

        {/* WAGER LEDGER LOGS TAB */}
        {activeTab === 'ledger' && (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
            
            {/* LEFT: Wagering Logs */}
            <section className="lg:col-span-3 bg-[#111624] border border-[#202b41] rounded-3xl p-6 shadow-xl space-y-5">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-slate-800 pb-3 mb-2">
                <div>
                  <h3 className="text-lg font-bold font-display uppercase text-white">Turf Wagering Logs Ledger</h3>
                  <p className="text-xs text-slate-400">Review your historic bets records, cancelled wagers, and placed slips payouts.</p>
                </div>
                <span className="text-xs font-mono text-slate-300 uppercase bg-slate-800 px-3 py-1 rounded-full">{betsHistory.length} Slips Placed</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {betsHistory.length === 0 ? (
                  <div className="md:col-span-2 text-center py-10 text-slate-400 font-mono text-xs uppercase tracking-widest">
                    No wager details recorded yet. Select horse and place bet in race center!
                  </div>
                ) : (
                  betsHistory.map(b => (
                    <div
                      key={b.id}
                      className={`p-4 rounded-2xl border ${
                        b.status === 'WON'
                          ? 'bg-emerald-950/15 border-emerald-500/30 text-slate-200'
                          : b.status === 'LOST'
                          ? 'bg-red-950/10 border-red-950/40 opacity-70 text-slate-400'
                          : 'bg-[#151c2c] border-slate-700/65 text-slate-200 shadow-md'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`text-[8px] font-black font-mono uppercase px-1.5 py-0.2 rounded border ${
                              b.status === 'WON'
                                ? 'bg-emerald-950/20 text-[#a3e635] border-emerald-550/20'
                                : b.status === 'LOST'
                                ? 'bg-red-900/30 text-red-400 border-red-900/20'
                                : 'bg-white/10 text-white border-white/10'
                            }`}>
                              {b.status} • {b.betType}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">{b.timestamp}</span>
                          </div>
                          <h4 className="text-sm font-bold text-white uppercase mt-2">{b.horseName}</h4>
                          <p className="text-xs text-slate-400 mt-0.5">{b.raceName}</p>
                        </div>

                        <div className="text-right">
                          <span className="text-[9px] text-slate-400 block uppercase font-mono">Punt Stake</span>
                          <span className="text-sm font-black font-mono text-white">₹{b.amount.toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="border-t border-slate-800/60 my-3 pt-2.5 flex justify-between items-center text-xs font-mono">
                        <span>Odds: {b.odds}x</span>
                        {b.status === 'PENDING' ? (
                          <button
                            onClick={() => handleCancelBet(b.id)}
                            className="text-red-400 hover:text-red-300 font-bold uppercase text-[9px] border border-red-500/20 px-2 py-0.5 rounded transition-all"
                          >
                            Refund Cancellation
                          </button>
                        ) : (
                          <span className="font-bold">
                            {b.status === 'WON' ? `Payout Returned: ₹${b.payout.toLocaleString()}` : 'Lost Return'}
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* RIGHT COLUMN: Performance & Archive */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* PERFORMANCE OVERVIEW WIDGET */}
              {(() => {
                const settledBets = betsHistory.filter(b => b.status === 'WON' || b.status === 'LOST');
                const wonBetsCount = betsHistory.filter(b => b.status === 'WON').length;
                const lostBetsCount = betsHistory.filter(b => b.status === 'LOST').length;
                const totalSettledCount = settledBets.length;
                const successRate = totalSettledCount > 0 ? Math.round((wonBetsCount / totalSettledCount) * 100) : 0;
                const totalStaked = settledBets.reduce((acc, curr) => acc + curr.amount, 0);
                const totalPayout = settledBets.filter(b => b.status === 'WON').reduce((acc, curr) => acc + curr.payout, 0);
                const netProfit = totalPayout - totalStaked;

                return (
                  <section className="bg-[#111624] border border-[#202b41] rounded-3xl p-5 shadow-xl space-y-4">
                    <div className="border-b border-slate-800 pb-3">
                      <h3 className="text-sm font-bold font-display uppercase tracking-wider text-white">Performance Overview</h3>
                      <p className="text-[11px] text-slate-400">Analysis of your resolved and settled wagers.</p>
                    </div>

                    <div className="flex items-center gap-6 bg-[#0c101b]/60 border border-slate-800/80 p-4 rounded-2xl">
                      {/* Left: Beautiful Circular Donut */}
                      <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                          {/* Background circle */}
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            stroke="#1e2637"
                            strokeWidth="8"
                            fill="transparent"
                          />
                          {/* Foreground progress circle */}
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            stroke={successRate > 0 ? "#a3e635" : "#1e2637"}
                            strokeWidth="8"
                            fill="transparent"
                            strokeDasharray={2 * Math.PI * 40}
                            strokeDashoffset={2 * Math.PI * 40 * (1 - successRate / 100)}
                            strokeLinecap="round"
                            className="transition-all duration-1000 ease-out"
                            style={{ filter: successRate > 0 ? 'drop-shadow(0px 0px 3px rgba(163, 230, 53, 0.5))' : 'none' }}
                          />
                        </svg>
                        <div className="absolute text-center flex flex-col justify-center items-center">
                          <span className="text-sm font-black text-white font-mono leading-none">{successRate}%</span>
                          <span className="text-[8px] text-slate-400 uppercase font-mono font-bold tracking-tight mt-0.5">Won</span>
                        </div>
                      </div>

                      {/* Right: Legends and Data summary */}
                      <div className="flex-1 space-y-2 font-mono text-[11px]">
                        <div className="flex justify-between items-center text-slate-300">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#a3e635]" />
                            <span>Wins:</span>
                          </div>
                          <span className="font-bold text-[#a3e635]">{wonBetsCount}</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-300 border-t border-slate-900/50 pt-1.5">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-red-500" />
                            <span>Losses:</span>
                          </div>
                          <span className="font-bold text-red-400">{lostBetsCount}</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-300 border-t border-slate-900/50 pt-1.5">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-slate-500" />
                            <span>Settled:</span>
                          </div>
                          <span className="font-bold text-slate-200">{totalSettledCount}</span>
                        </div>
                      </div>
                    </div>

                    {/* Additional simulated yield stat line */}
                    <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono">
                      <div className="bg-[#151c2c] border border-slate-800/80 p-2.5 rounded-xl">
                        <span className="text-[8px] text-slate-400 block uppercase font-bold">Simulated Return</span>
                        <span className={`text-[11px] font-black block mt-0.5 ${netProfit >= 0 ? 'text-[#a3e635]' : 'text-red-400'}`}>
                          {netProfit >= 0 ? '+' : ''}₹{netProfit.toLocaleString()}
                        </span>
                      </div>
                      <div className="bg-[#151c2c] border border-slate-800/80 p-2.5 rounded-xl">
                        <span className="text-[8px] text-slate-400 block uppercase font-bold">Yield Ratio</span>
                        <span className="text-[11px] font-black text-white block mt-0.5">
                          {totalStaked > 0 ? `${((totalPayout / totalStaked) * 100).toFixed(0)}%` : '0%'}
                        </span>
                      </div>
                    </div>
                  </section>
                );
              })()}

              {/* RIGHT: Race Archive */}
              <section className="bg-[#111624] border border-[#202b41] rounded-3xl p-6 shadow-xl space-y-5">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-slate-800 pb-3 mb-2">
                  <div>
                    <h3 className="text-lg font-bold font-display uppercase text-white">Simulated Race Archive</h3>
                    <p className="text-xs text-slate-400">Results of completed and resolved previous races.</p>
                  </div>
                  <span className="text-xs font-mono text-[#a3e635] uppercase bg-[#a3e635]/10 px-3 py-1 rounded-full">{raceArchive.length} Races</span>
                </div>

                <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1 scrollbar-none">
                  {raceArchive.length === 0 ? (
                    <p className="text-center py-8 text-slate-400 text-xs font-mono">No resolved races present in the archive yet.</p>
                  ) : (
                    raceArchive.map(arch => (
                      <div key={arch.id} className="bg-[#151c2c] border border-slate-800 rounded-2xl p-4 space-y-3">
                        <div className="flex justify-between items-start border-b border-slate-800/60 pb-2">
                          <div>
                            <span className="text-[9px] font-mono text-[#a3e635] bg-[#a3e635]/10 px-1.5 py-0.5 rounded uppercase">
                              {arch.venueName.split(' ')[0]}
                            </span>
                            <h4 className="text-xs font-bold text-slate-100 uppercase mt-1 leading-snug">{arch.raceName}</h4>
                          </div>
                          <div className="text-right font-mono text-[9px] text-slate-400">
                            <div>Time: {arch.time}</div>
                            <div className="text-[8px] opacity-80">{arch.timestamp}</div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {arch.results.map(res => (
                            <div key={res.rank} className="flex items-center justify-between text-xs bg-slate-950/25 border border-slate-900 px-3 py-2 rounded-xl">
                              <div className="flex items-center gap-2.5">
                                <span className={`w-6 h-6 rounded-md flex items-center justify-center font-black text-[10px] font-mono ${
                                  res.rank === 1 ? 'bg-yellow-400 text-slate-950' :
                                  res.rank === 2 ? 'bg-slate-300 text-slate-900' :
                                  'bg-amber-600 text-white'
                                }`}>
                                  {res.rank === 1 ? '1st' : res.rank === 2 ? '2nd' : '3rd'}
                                </span>
                                
                                <div className={`w-3.5 h-3.5 rounded-full bg-gradient-to-tr ${res.silkColor} border border-white/10 shrink-0`} />
                                
                                <div>
                                  <span className="font-bold text-slate-200 block text-xs leading-none">{res.horseName}</span>
                                  <span className="text-[9px] text-slate-400 font-mono">Jockey: {res.jockey}</span>
                                </div>
                              </div>

                              <div className="text-right">
                                <span className="text-[10px] text-slate-300 font-mono block">Gate {res.draw}</span>
                                <span className="text-[9px] text-slate-500 font-mono">Tr. {res.trainer.split(' ').pop()}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* SHOP TAB (LOYLATY DISPENSARY) */}
        {activeTab === 'shop' && (
          <section className="bg-[#111624] border border-[#202b41] rounded-3xl p-6 shadow-xl space-y-6">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-lg font-bold font-display uppercase text-white">Loyalty Premium Store Shop</h3>
                <p className="text-xs text-slate-400">Invest Turf Coins won on classic simulated tracks to obtain structural vouchers and status.</p>
              </div>
              <span className="bg-slate-800 border border-slate-700 px-3 py-1 rounded-full text-xs font-mono font-bold text-[#a3e635]">
                Coins Balance: {turfCoins.toLocaleString()} TC
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              
              {/* Product 1 */}
              <div className="bg-[#151c2c] border border-slate-800 rounded-3xl flex flex-col justify-between overflow-hidden shadow-lg group">
                <div className="relative h-32 overflow-hidden border-[#212b40] border-b">
                  <img
                    src="/images/jockey_closeup.png"
                    alt="Odds Booster"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151c2c] to-transparent opacity-60" />
                  <span className="absolute top-3 left-3 bg-[#a3e635] text-[#080d12] text-[8px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                    EQUIPMENT GEAR
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold uppercase text-white flex items-center gap-1.5">
                      <Zap className="w-4 h-4 text-yellow-400 animate-pulse" /> Odds Booster Voucher (+0.50x)
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                      Adds +0.50x directly to the payout odds of your supported horse on any single pool slip card. Stockpile and apply when confident!
                    </p>
                  </div>
                  <div className="mt-5 border-t border-slate-800/60 pt-3 flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-400 font-bold">Unlocks: 2,000 TC</span>
                    <button
                      onClick={() => {
                        if (turfCoins < 2000) {
                          showToast('❌ Insufficient Turf Coins to buy booster!');
                          return;
                        }
                        setTurfCoins(p => p - 2000);
                        setOddsBoosterCount(o => o + 1);
                        showToast('🎉 Odds Booster stocking success! Activate it in the race center bet slip.');
                      }}
                      className="py-1 px-3 bg-[#a3e635] text-[#080d12] hover:bg-[#b0f23d] font-bold text-[10px] uppercase rounded"
                    >
                      2,000 TC
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 2 */}
              <div className="bg-[#151c2c] border border-slate-800 rounded-3xl flex flex-col justify-between overflow-hidden shadow-lg group">
                <div className="relative h-32 overflow-hidden border-[#212b40] border-b">
                  <img
                    src="/images/cool_jockey_owner.png"
                    alt="VIP Guest Pass"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151c2c] to-transparent opacity-60" />
                  <span className="absolute top-3 left-3 bg-yellow-400 text-slate-950 text-[8px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                    ROYAL PRIVILEGE
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold uppercase text-white flex items-center gap-1">
                      <Crown className="w-4 h-4 text-yellow-500" /> Official VIP Guest Pass Info
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                      Generates a formal Royal VIP pass and scanned QR guest entry code. Grants exclusive prestige profiles flair next to tournament tracks.
                    </p>
                  </div>
                  <div className="mt-5 border-t border-slate-800/60 pt-3 flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-400 font-bold">Unlocks: 4,000 TC</span>
                    <button
                      onClick={() => {
                        if (vipPrivilege) {
                          setShowTicketModal(true);
                          return;
                        }
                        if (turfCoins < 4000) {
                          showToast('❌ Insufficient Turf Coins to buy VIP pass!');
                          return;
                        }
                        setTurfCoins(p => p - 4000);
                        setVipPrivilege(true);
                        setShowTicketModal(true);
                        showToast('🎉 VIP pass activated! Your QR code has been deployed successfully.');
                      }}
                      className="py-1 px-3 bg-[#a3e635] text-[#080d12] hover:bg-[#b0f23d] font-bold text-[10px] uppercase rounded"
                    >
                      {vipPrivilege ? 'VIEW PASS' : '4,000 TC'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Product 3 */}
              <div className="bg-[#151c2c] border border-slate-800 rounded-3xl flex flex-col justify-between overflow-hidden shadow-lg group">
                <div className="relative h-32 overflow-hidden border-[#212b40] border-b">
                  <img
                    src="/images/turf_action.png"
                    alt="Form Guide Formulas"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151c2c] to-transparent opacity-60" />
                  <span className="absolute top-3 left-3 bg-sky-400 text-slate-950 text-[8px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                    TURF ANALYTICS
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold uppercase text-white flex items-center gap-1.5">
                      <Sliders className="w-4 h-4 text-[#a3e635]" /> Elite Speed Ratings Guide Feed
                    </h4>
                    {secretGuideUnlocked && <span className="text-[8px] bg-[#a3e635] text-[#080d12] px-1 py-0.2 rounded font-mono mt-1 w-max block">UNLOCKED</span>}
                    <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                      Enables granular mathematical speed formulas inside horse runners lists to make your decision making process simple and easy!
                    </p>
                  </div>
                  <div className="mt-5 border-t border-slate-800/60 pt-3 flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-400 font-bold">Unlocks: 1,500 TC</span>
                    <button
                      onClick={() => {
                        if (secretGuideUnlocked) {
                          showToast('ℹ️ Filter is already active in the race list.');
                          return;
                        }
                        if (turfCoins < 1500) {
                          showToast('❌ Insufficient Turf Coins.');
                          return;
                        }
                        setTurfCoins(p => p - 1500);
                        setSecretGuideUnlocked(true);
                        showToast('🎉 Elite form guide list indicators are now active!');
                      }}
                      className="py-1 px-3 bg-[#a3e635] text-[#080d12] hover:bg-[#b0f23d] font-bold text-[10px] uppercase rounded"
                    >
                      {secretGuideUnlocked ? 'ACTIVE' : '1,500 TC'}
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Daily Streak Claim Panel info */}
            <div className="bg-[#151c2c] border border-slate-700/80 p-5.5 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <h4 className="text-sm font-bold text-white uppercase flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-orange-500 fill-current" /> Daily Streak Bonus Claim Box
                </h4>
                <p className="text-xs text-slate-400 mt-1">Unlock everyday checkins for massive practice balance and xp multipliers.</p>
              </div>
              <button
                onClick={() => {
                  if (streakClaimed) return;
                  setStreakClaimed(true);
                  setDailyStreak(s => s + 1);
                  setTurfCoins(prev => prev + 1500);
                  addXP(200);
                  showToast('🔥 Claimed! Earned +1,500 Turf Coins and +200 XP!');
                }}
                disabled={streakClaimed}
                className={`py-2 px-5 rounded-lg text-xs font-mono font-bold uppercase whitespace-nowrap transition-all ${
                  streakClaimed ? 'bg-[#1e2637] text-slate-500 cursor-not-allowed border border-slate-800' : 'bg-[#a3e635] text-[#080d12]'
                }`}
              >
                {streakClaimed ? 'CLAIMED TODAY' : '🎁 CLAIM BONUS REWARD'}
              </button>
            </div>
            
            {/* Daily Challenges Task block */}
            <div className="bg-[#151c2c] border border-slate-700/60 rounded-3xl p-5.5 space-y-4">
              <div>
                <h3 className="text-base font-bold text-white font-serif uppercase">Daily Club Turf Tasks</h3>
                <p className="text-xs text-slate-400">Accomplish specific lane statistics to claim rewards payouts!</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {challenges.map(ch => {
                  const done = ch.current >= ch.target;
                  return (
                    <div key={ch.id} className="bg-[#111521] border border-slate-800 p-3.5 rounded-xl flex flex-col justify-between">
                      <div>
                        <span className="text-[8px] bg-slate-800 text-slate-400 font-mono px-2 py-0.5 rounded font-extrabold uppercase">Mission Log</span>
                        <h4 className="text-xs font-bold text-white mt-1.5 uppercase tracking-wide">{ch.title}</h4>
                        <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">{ch.description}</p>
                      </div>
                      <div className="pt-3 border-t border-slate-800/80 mt-3 flex items-center justify-between text-[11px] font-mono">
                        <span className="text-slate-400">Prog: {ch.current}/{ch.target}</span>
                        {ch.claimed ? (
                          <span className="text-[9px] text-[#a3e635] uppercase font-bold">✓ Complete</span>
                        ) : done ? (
                          <button
                            onClick={() => {
                              setTurfCoins(c => c + ch.rewardCoins);
                              addXP(ch.rewardXp);
                              setChallenges(prev => prev.map(item => item.id === ch.id ? { ...item, claimed: true } : item));
                              showToast(`🎁 Claimed Challenge: +${ch.rewardCoins} Turf Coins, +${ch.rewardXp} XP!`);
                            }}
                            className="bg-[#a3e635] text-[#080d12] px-2 py-0.5 rounded text-[9px] font-bold hover:scale-105"
                          >
                            CLAIM
                          </button>
                        ) : (
                          <span className="text-slate-650 text-[9px] uppercase">Active</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </section>
        )}

        {/* LEADERBOARD / PRESTIGE TAB */}
        {activeTab === 'leaderboard' && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            
            <div className="lg:col-span-2 bg-[#111624] border border-[#202b41] rounded-3xl p-6 shadow-xl space-y-4">
              <div>
                <h3 className="text-lg font-bold font-display uppercase text-white">Turf Club Rankings Tournament</h3>
                <p className="text-xs text-slate-400">Compete with simulated elite punters in India to take crown status.</p>
              </div>

              <div className="space-y-2.5">
                {LEADERBOARD_DATA.map(user => (
                  <div
                    key={user.rank}
                    className={`p-3.5 rounded-xl border flex items-center justify-between gap-4 ${
                      user.isMe
                        ? 'bg-gradient-to-r from-slate-800 to-slate-900 border-[#a3e635]/40 shadow'
                        : 'bg-[#151c2c] border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold font-mono ${
                        user.rank === 1
                          ? 'bg-[#a3e635] text-[#080d12]'
                          : user.rank === 2
                          ? 'bg-slate-700 text-slate-100'
                          : 'bg-slate-800 text-slate-400'
                      }`}>
                        #{user.rank}
                      </span>
                      <div>
                        <h4 className="text-xs font-bold uppercase text-white flex items-center gap-1.5">
                          {user.name}
                          {user.isMe && (
                            <span className="text-[7px] bg-[#a3e635] text-[#080d12] px-1 py-0.1 rounded font-bold uppercase font-mono">
                              Me
                            </span>
                          )}
                        </h4>
                        <span className="text-[9px] text-slate-400 uppercase font-mono tracking-wider block">{user.badge}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[9px] text-slate-400 block uppercase font-mono">Simulated Payouts</span>
                      <span className="text-xs font-bold font-mono text-white">{user.earnings}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#111624] border border-[#202b41] rounded-3xl p-5 shadow-xl space-y-4">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 font-mono border-b border-slate-800 pb-2">
                Simulated Profile Stats Overview
              </h4>
              
              <div className="space-y-3 font-mono text-xs text-slate-300">
                <div className="bg-[#151c2c] p-3 rounded-lg border border-slate-850 flex justify-between">
                  <span className="text-slate-400">Wagers Lock count:</span>
                  <span className="font-bold text-white">{betsHistory.length} Slip entries</span>
                </div>
                <div className="bg-[#151c2c] p-3 rounded-lg border border-slate-850 flex justify-between">
                  <span className="text-slate-400">Secured Payout wins:</span>
                  <span className="font-bold text-[#a3e635]">
                    {betsHistory.filter(b => b.status === 'WON').length}
                  </span>
                </div>
                <div className="bg-[#151c2c] p-3 rounded-lg border border-slate-850 flex justify-between">
                  <span className="text-slate-400">Peak single Payout:</span>
                  <span className="font-bold text-white">
                    ₹{(Math.max(...betsHistory.map(b => b.payout)) || 0).toLocaleString()}
                  </span>
                </div>
              </div>

              {vipPrivilege && (
                <div className="bg-yellow-500/5 rounded-xl p-3.5 border border-yellow-500/20 text-center space-y-2">
                  <Crown className="w-6 h-6 text-yellow-500 mx-auto animate-bounce-slow" />
                  <p className="text-[10px] text-slate-300 font-mono uppercase tracking-wider">Mahalaxmi Box Patron Pass Active</p>
                  <button
                    onClick={() => setShowTicketModal(true)}
                    className="py-1 px-3 bg-yellow-500 hover:bg-yellow-400 text-slate-900 text-[10px] font-bold rounded uppercase tracking-wider transition-all"
                  >
                    View QR Gate ticket
                  </button>
                </div>
              )}
            </div>

          </section>
        )}

        {/* GUIDE TAB */}
        {activeTab === 'guide' && (
          <section className="bg-[#111624] border border-[#202b41] rounded-3xl p-6 shadow-xl space-y-6">
            <div>
              <h3 className="text-lg font-bold font-display uppercase text-white">Horse racing Pools Guide Info</h3>
              <p className="text-xs text-slate-400 mt-1">Understanding IndiaRace structural pool parameters and risk modifiers.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              
              <div className="bg-[#151c2c] rounded-2xl p-4.5 border border-slate-700/50">
                <span className="w-8 h-8 rounded-lg bg-white/5 border border-slate-700 flex items-center justify-center font-bold text-sm text-[#a3e635] font-mono mb-3">W</span>
                <h4 className="text-xs font-bold uppercase text-white font-mono">WIN Pool Type</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  The primary wager. Supported runner must place exactly <strong className="text-white">1st Position</strong>. Yields highest multipliers.
                </p>
              </div>

              <div className="bg-[#151c2c] rounded-2xl p-4.5 border border-slate-700/50">
                <span className="w-8 h-8 rounded-lg bg-white/5 border border-slate-700 flex items-center justify-center font-bold text-sm text-slate-200 font-mono mb-3">P</span>
                <h4 className="text-xs font-bold uppercase text-white font-mono">PLACE Pool Type</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Consistent lower risk hedging. Supported runner can finish in any top 3 places in the derby classic racing block.
                </p>
              </div>

              <div className="bg-[#151c2c] rounded-2xl p-4.5 border border-slate-700/50">
                <span className="w-8 h-8 rounded-lg bg-white/5 border border-slate-700 flex items-center justify-center font-bold text-sm text-slate-350 font-mono mb-3">S</span>
                <h4 className="text-xs font-bold uppercase text-white font-mono">SHP (Second Horse Pool)</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Highly tactical sleeper. Supported runner must finish exactly <strong className="text-white">2nd Position</strong>. Excellent against heavy favorites!
                </p>
              </div>

            </div>
          </section>
        )}

        {/* PADDOCK PRESS TAB (50 High Engagement Media) */}
        {activeTab === 'press' && (
          <section className="space-y-6">
            
            {/* Gallery Intro Banner */}
            <div className="bg-gradient-to-r from-[#111624] via-[#1a233b] to-[#111624] border border-[#202b41] rounded-3xl p-6 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 animate-fade-in">
              <div className="space-y-2 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] bg-[#a3e635]/20 text-[#a3e635] px-2.5 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider animate-pulse">Press Lounge Live</span>
                  <span className="text-xs text-slate-400 font-mono">• 50 High-Res Encounters</span>
                </div>
                <h3 className="text-xl md:text-2xl font-extrabold font-display uppercase text-white tracking-wide">
                  Paddock Media & Stable Chronicle
                </h3>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                  Browse real-time professional photography from behind-the-scenes turf chambers. Examine equine muscles, gate strategies, and stable secrets. <span className="text-[#a3e635] font-semibold">Scan verified images to extract secret Turf Coins and expert racing pointers!</span>
                </p>
              </div>

              {/* Engagement Stats board */}
              <div className="grid grid-cols-3 gap-2 w-full md:w-auto font-mono text-center shrink-0">
                <div className="bg-[#0c101b]/85 border border-[#202b41] p-3 rounded-2xl min-w-[100px]">
                  <span className="text-[9px] text-slate-400 block uppercase font-bold">Total Gallery</span>
                  <span className="text-lg font-black text-white block mt-0.5">{pressFeed.length}</span>
                  <span className="text-[8px] text-[#a3e635] block uppercase mt-0.5">Photos Loaded</span>
                </div>
                <div className="bg-[#0c101b]/85 border border-[#202b41] p-3 rounded-2xl min-w-[100px]">
                  <span className="text-[9px] text-slate-400 block uppercase font-bold">Interactions</span>
                  <span className="text-lg font-black text-rose-500 block mt-0.5">
                    {pressFeed.filter(item => {
                      const likedKey = `liked_${item.id}`;
                      return safeLocalStorage.getItem(likedKey) === 'true';
                    }).length}
                  </span>
                  <span className="text-[8px] text-slate-400 block uppercase mt-0.5">Likes Sent</span>
                </div>
                <div className="bg-[#0c101b]/85 border border-yellow-500/20 p-3 rounded-2xl min-w-[100px] relative overflow-hidden">
                  <span className="text-[9px] text-slate-400 block uppercase font-bold">Secret Scans</span>
                  <span className="text-lg font-black text-yellow-500 block mt-0.5">
                    {pressFeed.filter(item => item.bonusAmount && item.bonusClaimed).length}/10
                  </span>
                  <span className="text-[8px] text-yellow-400 block uppercase mt-0.5 font-bold">Claimed</span>
                </div>
              </div>
            </div>

            {/* Filters and Search toolbar */}
            <div className="bg-[#121927] border border-[#212b40]/60 p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              
              {/* Category Pills */}
              <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto scrollbar-none pb-2 md:pb-0">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold shrink-0 font-mono">Filter Category:</span>
                <div className="flex gap-2">
                  {[
                    { id: 'all', label: 'All Photos', count: 50 },
                    { id: 'horses', label: '🏇 Majestic Runners', count: 10 },
                    { id: 'paddock', label: '⚙️ Inside Paddock', count: 10 },
                    { id: 'stables', label: '🏡 Championship Stables', count: 10 },
                    { id: 'spectators', label: '🏟️ Spectator Arena', count: 10 },
                    { id: 'victory', label: '🏆 Winners Circle', count: 10 }
                  ].map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setPressCategoryFilter(cat.id as any)}
                      className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 border ${
                        pressCategoryFilter === cat.id
                          ? 'bg-[#a3e635] text-[#080d12] border-[#a3e635] font-black shadow-md'
                          : 'bg-[#151d2f]/60 border-slate-705 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800/45'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full leading-none ${
                        pressCategoryFilter === cat.id ? 'bg-[#080d12]/10 text-slate-900' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {cat.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Text Search */}
              <div className="relative w-full md:w-64 shrink-0">
                <Search className="w-4 h-4 absolute left-3 top-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search 50 media chronicles..."
                  value={pressSearchQuery}
                  onChange={(e) => setPressSearchQuery(e.target.value)}
                  className="w-full bg-[#151c2c] border border-slate-800 rounded-xl py-2.5 pl-9.5 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#a3e635] focus:ring-1 focus:ring-[#a3e635] transition-all font-mono"
                />
              </div>

            </div>

            {/* Photos Grid listing exactly 50 images container */}
            {(() => {
              const filteredList = pressFeed.filter(item => {
                const matchesCategory = pressCategoryFilter === 'all' || item.category === pressCategoryFilter;
                const matchesSearch = item.title.toLowerCase().includes(pressSearchQuery.toLowerCase()) ||
                  item.caption.toLowerCase().includes(pressSearchQuery.toLowerCase()) ||
                  item.insight.toLowerCase().includes(pressSearchQuery.toLowerCase());
                return matchesCategory && matchesSearch;
              });

              return (
                <div className="space-y-4">
                  <div className="flex justify-between items-center px-1 font-mono text-xs text-slate-400">
                    <span>Showing <b>{filteredList.length}</b> matches of 50 in current filter</span>
                    {pressSearchQuery && (
                      <button onClick={() => setPressSearchQuery('')} className="text-[#a3e635] hover:underline cursor-pointer">
                        Clear Search
                      </button>
                    )}
                  </div>

                  {filteredList.length === 0 ? (
                    <div className="bg-[#111624] border border-slate-800/80 rounded-2xl p-12 text-center text-slate-400 space-y-2">
                      <Camera className="w-12 h-12 text-slate-600 mx-auto animate-bounce" />
                      <h4 className="font-bold text-white uppercase text-sm">No Paddock Media Found</h4>
                      <p className="text-xs max-w-sm mx-auto font-mono">We couldn't track any stable pictures matching "{pressSearchQuery}". Try clearing filters or typing another key term.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                      {filteredList.map(item => {
                        const isLiked = safeLocalStorage.getItem(`liked_${item.id}`) === 'true';
                        const canScan = item.bonusAmount && !item.bonusClaimed;

                        return (
                          <div 
                            key={item.id} 
                            className="bg-[#111624] border border-[#202b41] rounded-2xl overflow-hidden shadow-xl flex flex-col hover:border-[#1e2e4f] transition-all duration-300 transform hover:-translate-y-1 group"
                          >
                            {/* Photo Container with zoom effect */}
                            <div className="relative aspect-video overflow-hidden bg-slate-950">
                              <img
                                src={item.imageUrl}
                                alt={item.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                              
                              {/* Category Ribbon */}
                              <span className="absolute top-3 left-3 bg-[#0c101b]/90 border border-slate-700 text-[#a3e635] text-[8px] font-mono font-extrabold uppercase px-2 py-0.5 rounded shadow-md tracking-wider">
                                {item.category}
                              </span>

                              {/* Live Views Badge */}
                              <div className="absolute bottom-3 right-3 bg-[#0c101b]/80 backdrop-blur-md px-2 py-1 rounded-md text-[9px] font-mono text-slate-300 flex items-center gap-1">
                                <Eye className="w-3 h-3 text-slate-400" />
                                <span>{item.views.toLocaleString()}</span>
                              </div>

                              {/* Scan Indicator Animation Overlay */}
                              {canScan && (
                                <div className="absolute inset-0 bg-[#a3e635]/5 flex flex-col justify-end p-3 font-mono">
                                  <div className="bg-[#0c101b]/95 border border-yellow-500/30 rounded-xl p-2 px-3 space-y-1 text-center animate-pulse">
                                    <span className="text-[9px] text-yellow-400 font-extrabold flex items-center justify-center gap-1">
                                      ★ HIDDEN BONUS UNCOVERED!
                                    </span>
                                    <span className="text-[10px] text-white font-bold block">
                                      Scan to extract {item.bonusAmount} TC
                                    </span>
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Info Block */}
                            <div className="p-4 flex-1 flex flex-col justify-between space-y-3.5">
                              <div className="space-y-1.5">
                                <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wide leading-snug group-hover:text-[#a3e635] transition-colors font-mono">
                                  {item.title}
                                </h4>
                                <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-3">
                                  {item.caption}
                                </p>
                              </div>

                              {/* Expandable Paddock Insider Insight */}
                              <div className="bg-slate-950/40 rounded-xl p-3 border border-slate-900 text-[10px] leading-relaxed font-sans">
                                <span className="text-[8px] text-[#a3e635] font-mono font-bold block uppercase tracking-wider mb-1">
                                  🔎 Paddock Analyst Intel
                                </span>
                                <p className="text-slate-300 leading-normal">
                                  {item.insight}
                                </p>
                              </div>

                              {/* Interactive Actions bar */}
                              <div className="pt-2 border-t border-slate-800/85 mt-auto flex items-center justify-between gap-2">
                                <button
                                  onClick={() => handleLikePressItem(item.id)}
                                  className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer font-mono ${
                                    isLiked
                                      ? 'bg-rose-550/10 text-rose-450 border border-rose-500/20'
                                      : 'bg-white/5 border border-slate-800 hover:bg-white/10 text-slate-300'
                                  }`}
                                >
                                  <Heart className={`w-3 h-3 ${isLiked ? 'fill-current text-rose-500' : 'text-slate-400'}`} />
                                  <span>{item.likes} Likes</span>
                                </button>

                                {item.bonusAmount ? (
                                  <button
                                    disabled={item.bonusClaimed}
                                    onClick={() => handleClaimPressBonus(item.id, item.bonusAmount!)}
                                    className={`flex-1 py-1.5 rounded-lg text-[10px] font-extrabold uppercase transition-all duration-150 flex items-center justify-center gap-1 cursor-pointer font-mono ${
                                      item.bonusClaimed
                                        ? 'bg-slate-900 border border-slate-800 text-slate-500 cursor-not-allowed'
                                        : 'bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-black shadow-md border border-yellow-600'
                                    }`}
                                  >
                                    <Sparkles className="w-3 h-3 animate-pulse" />
                                    <span>{item.bonusClaimed ? 'Scanned' : 'Scan'}</span>
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => {
                                      // Copy story share simulated toast!
                                      setCelebrationDetails({
                                        won: false,
                                        amount: 0,
                                        message: `Copied bulletin link for "${item.title}" successfully to simulated turf clipboard!`
                                      });
                                      setShowCelebration(true);
                                    }}
                                    className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 border border-slate-800 transition-all cursor-pointer"
                                    title="Share Bulletin"
                                  >
                                    <Share2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })()}

          </section>
        )}

      </main>

      {/* MODAL CHECKOUT CELEBRATION */}
      {showCelebration && celebrationDetails && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#10141e] border-2 border-[#a3e635]/80 max-w-sm w-full p-6 rounded-2xl text-center shadow-2xl relative animate-fade-in text-[#f1f5f9]">
            <button onClick={() => setShowCelebration(false)} className="absolute top-4.5 right-4.5 text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>

            {celebrationDetails.won ? (
              <div className="space-y-4">
                <div className="w-12 h-12 bg-[#a3e635]/15 border border-[#a3e635]/35 rounded-full flex items-center justify-center mx-auto text-[#a3e635]">
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </div>
                <h3 className="text-lg font-black font-display uppercase tracking-wider text-[#a3e635]">
                  Wager Payout Unlocked! 🎉
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                  {celebrationDetails.message}
                </p>
                <div className="bg-[#151b29] border border-slate-800 p-3 rounded-xl">
                  <span className="text-[8px] text-slate-400 uppercase font-mono block">STAKES RETURNED AMOUNT</span>
                  <span className="text-lg font-black font-mono text-[#a3e635] mt-0.5 block leading-none">
                     +₹{celebrationDetails.amount.toLocaleString()} 
                  </span>
                </div>
                <button
                  onClick={() => setShowCelebration(false)}
                  className="w-full py-2.5 bg-[#a3e635] hover:bg-[#b0f23d] text-[#080d12] font-black text-xs uppercase tracking-widest rounded-lg cursor-pointer"
                >
                  Collect Cash & Back Next Runner
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="w-12 h-12 bg-red-900/10 border border-red-500/25 rounded-full flex items-center justify-center mx-auto text-red-400">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-red-400 uppercase font-mono">Race Completed</h3>
                <p className="text-xs text-slate-350 leading-relaxed">
                  {celebrationDetails.message}
                </p>
                <button
                  onClick={() => setShowCelebration(false)}
                  className="w-full py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-bold rounded-lg cursor-pointer font-mono"
                >
                  Dismiss Detail view
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* LIVE BROADCAST DERBY ARENA MODAL OVERLAY */}
      {isRaceSimulating && (
        <div className="fixed inset-0 z-50 bg-[#06080c]/95 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
          <div className="bg-[#0e121a] border border-[#212b40] w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-auto md:h-[620px] max-h-[95vh] animate-fade-in">
            
            {/* LEFT AREA: ACTUAL INTERACTIVE RACETRACK VIEWPORT */}
            <div className="flex-1 p-4 sm:p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#1d2739] overflow-hidden">
              <div>
                {/* Header feed bar */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                    </span>
                    <div>
                      <span className="text-[9px] text-slate-400 font-mono font-bold tracking-widest uppercase block">Live Track Broadcast</span>
                      <h3 className="text-sm font-bold text-white flex items-center gap-1.5 font-display">
                        <Tv className="w-4 h-4 text-[#a3e635]" /> {selectedVenue.name.toUpperCase()} TURF COVENANT
                      </h3>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[8px] text-slate-500 font-mono tracking-widest block font-bold">RACE CODE</span>
                    <span className="text-xs text-[#a3e635] font-black font-mono">#{selectedRace.id.toUpperCase()}</span>
                  </div>
                </div>

                {/* Sub status row */}
                <div className="grid grid-cols-3 gap-2 bg-[#090b10] border border-slate-900 rounded-xl p-2 mb-4 text-[9px] font-mono text-slate-400">
                  <div className="flex items-center gap-1 justify-center border-r border-slate-900/60">
                    <Flag className="w-3 h-3 text-[#a3e635]" />
                    <span>TURF: METROPOLITAN</span>
                  </div>
                  <div className="flex items-center gap-1 justify-center border-r border-slate-900/60">
                    <Volume2 className="w-3 h-3 text-cyan-400 animate-pulse" />
                    <span className="truncate">LIVE VOICE</span>
                  </div>
                  <div className="flex items-center gap-1 justify-center font-bold text-pink-500">
                    <Sparkles className="w-3 h-3" />
                    <span>ANIMATED COLS</span>
                  </div>
                </div>
              </div>

              {/* 2D HORIZONTAL RACE TRACK ARENA */}
              <div className="flex-1 min-h-[220px] sm:min-h-[260px] bg-[#0c121e] border-y border-[#182335] rounded-2xl relative overflow-hidden flex flex-col justify-between py-2 px-1">
                {/* Visual horizontal track stripes with grass styling */}
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/20 via-emerald-900/10 to-emerald-950/20 pointer-events-none z-0" />
                
                {/* Scrolling turf pattern effect using styled divs */}
                <div className="absolute inset-0 z-0 bg-[linear-gradient(90deg,rgba(163,230,53,0.02)_1px,transparent_1px)] bg-[size:40px_100%] animate-track-drift" />

                {/* Starting booth markers overlay */}
                <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#17253b] to-transparent z-10 border-r border-slate-800/40 flex flex-col justify-around py-2">
                  <div className="text-[7px] text-slate-500 font-mono text-center font-bold">GATES</div>
                </div>

                {/* Vertical white lines defining finish zone */}
                <div className="absolute right-12 top-0 bottom-0 w-[4px] bg-red-600/30 border-x border-dashed border-red-500/80 z-10" />
                <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-white z-10" />
                
                {/* Finish Line Text Banner ribbon */}
                <div className="absolute right-3.5 top-2 z-10 bg-red-600 border border-red-500 text-white font-mono font-bold text-[8px] px-1.5 py-0.5 rounded shadow tracking-wider uppercase">
                  Finish
                </div>

                {/* Actual Active Turf Lanes (5 parallel track bars) */}
                <div className="flex-1 flex flex-col justify-around relative z-10 py-1 pl-8 pr-16 space-y-1">
                  {selectedRace.horses.map((horse, idx) => {
                    const progress = simulationProgress[horse.id] || 0;
                    const betOnThis = betsHistory.find(b => b.raceId === selectedRace.id && b.horseId === horse.id && b.status === 'PENDING');
                    
                    // alternate gallop latency delay styles for visual realism
                    const delayClass = idx % 3 === 0 ? 'animate-gallop' : idx % 3 === 1 ? 'animate-gallop-delay-1' : 'animate-gallop-delay-2';
                    const leadingHorse = liveLeaders[0]?.horse;
                    const isLeaderNow = leadingHorse?.id === horse.id && progress > 5;

                    return (
                      <div key={horse.id} className="relative w-full h-11 flex items-center bg-[#070b12]/95 border border-[#182335]/40 rounded-lg group overflow-hidden">
                        
                        {/* Background progress track indicator bar */}
                        <div 
                          style={{ width: `${progress}%` }} 
                          className="absolute left-0 top-0 bottom-0 bg-[#a3e635]/5 border-r border-[#a3e635]/20 transition-all duration-150 ease-out z-0"
                        />

                        {/* Lane draw gate label */}
                        <span className="absolute left-2.5 text-[8.5px] font-mono text-slate-500 font-extrabold z-10 select-none">L{horse.draw}</span>

                        {/* Galloping Horse card unit */}
                        <div
                          style={{ left: `${Math.min(94, Math.max(0, progress))}%` }}
                          className="absolute z-10 top-0 bottom-0 flex items-center transition-all duration-150 ease-out"
                        >
                          <div className={`relative flex items-center gap-1.5 ${delayClass}`}>
                            {/* Dust puffs trailing */}
                            {progress > 5 && progress < 100 && (
                              <div className="absolute -left-3 bottom-0 w-2.5 h-2.5 bg-slate-500/20 rounded-full blur-xs animate-dust" />
                            )}

                            {/* Horse image + Silk wrapper */}
                            <div className={`relative w-8 h-8 rounded-full flex items-center justify-center p-0.5 shadow-lg border-2 ${betOnThis ? 'border-[#a3e635] scale-110 ring-2 ring-[#a3e635]/25 animate-blink-glow bg-slate-900' : 'border-slate-800 bg-slate-900'}`}>
                              <img 
                                src={horse.imageUrl} 
                                alt={horse.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full rounded-full object-cover"
                              />

                              {/* Small overlays: Wager Badge or Leader Crown */}
                              {betOnThis && (
                                <span className="absolute -top-1.5 -right-1 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-mono text-[5px] px-0.5 rounded leading-none scale-90 uppercase font-black tracking-widest border border-white/20 shadow">
                                  BET
                                </span>
                              )}

                              {isLeaderNow && (
                                <span className="absolute -top-1.5 -left-1 bg-yellow-400 text-slate-950 font-mono text-[5px] px-0.5 rounded leading-none scale-90 uppercase font-black border border-slate-950 shadow flex items-center">
                                  👑 LDR
                                </span>
                              )}
                              
                              {progress >= 100 && (
                                <span className="absolute -bottom-1 -right-0.5 bg-yellow-405 text-black rounded-full p-0.5 text-[5.5px] font-bold">
                                  🚩
                                </span>
                              )}
                            </div>

                            {/* Runner brief text */}
                            <div className="hidden sm:flex flex-col bg-[#0d121de4] border border-slate-800/80 px-1.5 py-0.5 rounded text-[8px] font-mono shadow-md whitespace-nowrap z-20">
                              <span className="text-white font-black flex items-center gap-0.5 leading-tight">
                                {horse.name} 
                              </span>
                              <span className="text-slate-400 text-[7px] leading-tight font-bold">G{horse.draw} • {horse.jockey}</span>
                            </div>

                            {/* Micro indicator label with live progress */}
                            <span className="text-[10px] sm:hidden font-bold pr-1">🏇</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Running Track background lanes grid details */}
                <div className="h-6 px-4 bg-[#080c14]/95 border-t border-[#182335]/80 flex items-center justify-between text-[8px] font-mono text-slate-500 relative z-10 pl-8">
                  <span className="font-bold">🚦 START BARRIER</span>
                  <span>↔️ 200m Mark</span>
                  <span>↔️ 400m Mark</span>
                  <span>↔️ 600m Mark</span>
                  <span>↔️ 800m Mark</span>
                  <span className="text-red-400 font-black flex items-center gap-0.5">🏁 RACING STRIPE</span>
                </div>
              </div>

              {/* LIVE PLAY-BY-PLAY COMMENTARY ANNX */}
              <div className="mt-4 bg-[#0a0d13] border border-slate-900 rounded-2xl p-3.5 flex items-center gap-3 shadow-inner">
                <div className="w-10 h-10 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center text-slate-400 shrink-0 font-mono text-xs">
                  📣
                </div>
                <div>
                  <span className="text-[8px] text-[#a3e635] uppercase tracking-widest font-mono font-bold block mb-0.5">COMMUNITY COMMENTARY:</span>
                  <p className="text-[11px] text-[#f1f5f9] font-medium leading-relaxed italic">{commentaryLine}</p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDEBAR: REAL-TIME POSITION BOARD & MULTIPLIERS */}
            <div className="w-full md:w-80 bg-[#090b10] p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
              <div>
                <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider font-mono border-b border-[#212b40]/60 pb-2 mb-4 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-[#a3e635]" /> Live Leaders Board
                </h3>

                {/* Real-time sorted table */}
                <div className="space-y-2.5">
                  {liveLeaders.map((item, index) => {
                    const isWagered = !!item.bet;
                    const isWinner = item.progress >= 100;
                    return (
                      <div 
                        key={item.horse.id} 
                        className={`flex items-center justify-between p-2.5 rounded-xl border transition-all duration-300 ${
                          isWagered 
                            ? 'bg-emerald-950/20 border-[#a3e635]/35 shadow-[0_0_15px_rgba(163,230,53,0.05)]' 
                            : 'bg-[#0f1422] border-slate-800/40'
                        } ${isWinner && index === 0 ? 'ring-2 ring-yellow-400' : ''}`}
                      >
                        <div className="flex items-center gap-2">
                          {/* Live rank index label */}
                          <div className={`w-5 h-5 rounded-md flex items-center justify-center font-mono text-[9px] font-black ${
                            index === 0 ? 'bg-amber-400 text-slate-950 shadow-sm shadow-amber-400/20' :
                            index === 1 ? 'bg-slate-300 text-slate-950' :
                            index === 2 ? 'bg-amber-700 text-white' :
                            'bg-slate-950 text-slate-400 border border-slate-800'
                          }`}>
                            {index + 1}
                          </div>

                          {/* Profile image with Gate slot indicator */}
                          <div className="relative">
                            <div className={`w-7 h-7 rounded-full bg-gradient-to-tr ${item.horse.silkColor} border border-white/10 shrink-0 p-0.5 overflow-hidden`}>
                              <img 
                                src={item.horse.imageUrl} 
                                alt={item.horse.name}
                                className="w-full h-full rounded-full object-cover"
                              />
                            </div>
                            <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-slate-900 border border-slate-850 text-slate-400 rounded-full flex items-center justify-center font-mono text-[7px] font-bold">
                              G{item.horse.draw}
                            </span>
                          </div>

                          {/* Detail metadata */}
                          <div className="ml-1 min-w-0">
                            <span className="text-[11px] font-bold text-white block leading-snug truncate">{item.horse.name}</span>
                            <span className="text-[8px] text-slate-400 font-mono block leading-none font-semibold">Jockey: {item.horse.jockey}</span>
                          </div>
                        </div>

                        {/* Progress and status column */}
                        <div className="text-right flex flex-col items-end shrink-0">
                          <span className="text-[11px] font-black font-mono block text-[#a3e635] leading-none">
                            {Math.floor(item.progress)}%
                          </span>
                          {isWagered && item.bet && (
                            <span className="inline-block mt-1 text-[5px] bg-gradient-to-r from-pink-500 to-rose-500 text-white font-mono px-1 rounded uppercase font-black tracking-wider shadow">
                              {item.bet.betType} • ₹{item.bet.amount}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* FOOTER WIDGET INSIDE LIVE BROADCAST */}
              <div className="mt-6 pt-4 border-t border-slate-900">
                <div className="bg-[#0b0e14] border border-slate-900 rounded-xl p-3 text-center mb-4">
                  <span className="text-[8px] text-[#a3e635] font-mono font-bold block uppercase tracking-wide mb-1">RACING CONTROL BOX</span>
                  <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                    Watch the live horses dash along the tracks in real-time. Payout rewards are resolved immediately once runners breach the finish line post.
                  </p>
                </div>

                <button
                  onClick={() => {
                    // Quick finish action: set skip flag so horses complete instantly
                    skipSimulationRef.current = true;
                  }}
                  className="w-full py-2.5 bg-slate-950 hover:bg-slate-900 text-[#a3e635] font-extrabold text-[10px] uppercase tracking-wider rounded-xl font-mono border border-[#a3e635]/20 hover:border-[#a3e635]/40 transition shadow-inner"
                >
                  ⚡ Instantly Resolve Track Finish
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* MODAL TICKET PASS BOX */}
      {showTicketModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#121723] border border-slate-800 max-w-xs w-full p-5 rounded-2xl relative text-center text-slate-200">
            <button onClick={() => setShowTicketModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
            <div className="w-10 h-10 bg-[#a3e635]/10 border border-[#a3e635]/30 rounded-full flex items-center justify-center mx-auto text-[#a3e635] mb-3">
              <Gift className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">Royal Patron VIP Gate Ticket</h3>
            <p className="text-[9px] text-[#a3e635] font-mono mt-0.5 uppercase tracking-widest">MAHALAXMI MONSOON MEMBERS BOX</p>

            <div className="bg-[#0b0e16] border border-slate-800 p-3 rounded-lg mt-3.5 text-left font-mono text-[10px] space-y-1.5 grayscale-40">
              <div className="flex justify-between">
                <span className="text-slate-500">MEMBER REF:</span>
                <span className="text-slate-200 font-bold">PIYUSH S.</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">CLASS TYPE:</span>
                <span className="text-[#a3e635] font-bold">GOLD VIP LEVEL</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">SECURITY LOCK:</span>
                <span className="text-slate-300">TKT-VIP-MB81A</span>
              </div>
              
              <div className="border-t border-slate-800 my-2"></div>
              
              <div className="flex flex-col items-center gap-1">
                <div className="bg-white p-1 rounded-sm inline-block">
                  <div className="grid grid-cols-4 gap-1 w-16 h-16 bg-white">
                    {[1,0,1,1, 1,1,0,1, 0,1,1,0, 1,0,1,1].map((v, i) => (
                      <div key={i} className={`w-full h-full ${v ? 'bg-black' : 'bg-white'}`} />
                    ))}
                  </div>
                </div>
                <span className="text-[8px] text-slate-500 font-sans">Scan at Royal Box turnstile gate</span>
              </div>
            </div>

            <button
              onClick={() => setShowTicketModal(false)}
              className="mt-4 w-full py-2 bg-slate-800 hover:bg-slate-750 text-white font-bold text-[10px] uppercase rounded-lg"
            >
              Done & Close
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-[#0c101b] border-t border-[#212b40]/60 py-4.5 px-4 text-center text-[10px] text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>© 2026 IndiaRace Turf Club Elite. Practice simulated client wagers. Inspired by authentic Indiarace.com systems.</p>
          <a href="https://www.indiarace.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#a3e635] flex items-center gap-1 transition-colors">
            Source Website <ExternalLink size={10} />
          </a>
        </div>
      </footer>

    </div>
  );
}
