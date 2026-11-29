import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Icon, Icons, AetherLogo, KronosAiLogo } from './brand.jsx';

// ========================================================================
// CONSTANTS & DEFAULT DATA
// ========================================================================
const STITCH_THEMES = {
  romer: { id: 'romer', name: 'Romer Pure Void', accent: '#22D3EE', accentSoft: 'rgba(34,211,238,0.10)', accentBorder: 'rgba(34,211,238,0.32)' },
  indigo: { id: 'indigo', name: 'Romer Neural Indigo', accent: '#818CF8', accentSoft: 'rgba(129,140,248,0.12)', accentBorder: 'rgba(129,140,248,0.34)' },
  emerald: { id: 'emerald', name: 'Romer Vector Emerald', accent: '#34D399', accentSoft: 'rgba(52,211,153,0.10)', accentBorder: 'rgba(52,211,153,0.32)' }
};

const DAYS_OF_WEEK = [
  { key: 'Mon', label: 'Monday', short: 'MON' },
  { key: 'Tue', label: 'Tuesday', short: 'TUE' },
  { key: 'Wed', label: 'Wednesday', short: 'WED' },
  { key: 'Thu', label: 'Thursday', short: 'THU' },
  { key: 'Fri', label: 'Friday', short: 'FRI' },
  { key: 'Sat', label: 'Saturday', short: 'SAT' },
  { key: 'Sun', label: 'Sunday', short: 'SUN' }
];

const DEFAULT_PROFILE = {
  fullName: 'Athlete',
  weightKg: 74.5,
  heightCm: 178,
  age: 25,
  targetCalories: 2450,
  targetProtein: 155,
  gymTime: '6:30 PM',
  weightHistory: [{ date: '2026-11-29', weight: 74.5 }]
};

const DEFAULT_NUTRITION = [
  { id: 'nut-1', name: 'Moong & Kala Chana Sprouts', amount: '150g bowl', protein: 14, done: false },
  { id: 'nut-2', name: 'Whole Boiled Eggs', amount: '4 eggs', protein: 24, done: false },
  { id: 'nut-3', name: 'Creatine Monohydrate', amount: '5g scoop + 400ml water', protein: 0, done: false }
];

const DEFAULT_GYM_PLAN = {
  Mon: {
    splitName: 'Chest & Triceps',
    scheduleTime: '6:30 PM',
    isRunningDay: false,
    muscles: ['Upper Chest', 'Mid Chest', 'Triceps'],
    exercises: [
      {
        id: 'mon-1',
        name: 'Incline Smith Machine Press',
        muscle: 'Upper Chest',
        machineNote: 'Bench 30°, controlled 3s eccentric',
        lastBest: '60kg × 10',
        sets: [
          { id: 's1', weight: 60, reps: 10, done: false },
          { id: 's2', weight: 60, reps: 9, done: false },
          { id: 's3', weight: 55, reps: 10, done: false }
        ]
      },
      {
        id: 'mon-2',
        name: 'Pec Deck Fly Machine',
        muscle: 'Mid Chest',
        machineNote: 'Seat #4, 1s squeeze at peak',
        lastBest: '45kg × 12',
        sets: [
          { id: 's1', weight: 45, reps: 12, done: false },
          { id: 's2', weight: 45, reps: 12, done: false }
        ]
      },
      {
        id: 'mon-3',
        name: 'Cable Rope Pushdown',
        muscle: 'Triceps',
        machineNote: 'Pin #7, elbows locked at ribs',
        lastBest: '25kg × 15',
        sets: [
          { id: 's1', weight: 25, reps: 15, done: false },
          { id: 's2', weight: 25, reps: 12, done: false }
        ]
      }
    ]
  },
  Tue: {
    splitName: 'Back & Biceps',
    scheduleTime: '6:30 PM',
    isRunningDay: false,
    muscles: ['Lats', 'Upper Back', 'Biceps'],
    exercises: [
      {
        id: 'tue-1',
        name: 'Wide-Grip Lat Pulldown Machine',
        muscle: 'Lats',
        machineNote: 'Thigh pad tight, pull to upper chest',
        lastBest: '55kg × 10',
        sets: [
          { id: 's1', weight: 55, reps: 10, done: false },
          { id: 's2', weight: 55, reps: 10, done: false }
        ]
      },
      {
        id: 'tue-2',
        name: 'Seated Cable Row Machine',
        muscle: 'Upper Back',
        machineNote: 'Neutral V-grip, pause at sternum',
        lastBest: '50kg × 12',
        sets: [
          { id: 's1', weight: 50, reps: 12, done: false },
          { id: 's2', weight: 50, reps: 10, done: false }
        ]
      },
      {
        id: 'tue-3',
        name: 'Preacher Curl Machine',
        muscle: 'Biceps',
        machineNote: 'Full stretch at bottom',
        lastBest: '30kg × 12',
        sets: [
          { id: 's1', weight: 30, reps: 12, done: false },
          { id: 's2', weight: 30, reps: 10, done: false }
        ]
      }
    ]
  },
  Wed: {
    splitName: 'Legs & Core',
    scheduleTime: '6:30 PM',
    isRunningDay: false,
    muscles: ['Quads', 'Hamstrings', 'Calves'],
    exercises: [
      {
        id: 'wed-1',
        name: '45° Angled Leg Press Machine',
        muscle: 'Quads',
        machineNote: 'Feet shoulder-width, full depth',
        lastBest: '140kg × 10',
        sets: [
          { id: 's1', weight: 140, reps: 10, done: false },
          { id: 's2', weight: 140, reps: 10, done: false }
        ]
      },
      {
        id: 'wed-2',
        name: 'Seated Leg Curl Machine',
        muscle: 'Hamstrings',
        machineNote: 'Pad above Achilles, 2s negative',
        lastBest: '45kg × 12',
        sets: [
          { id: 's1', weight: 45, reps: 12, done: false },
          { id: 's2', weight: 45, reps: 12, done: false }
        ]
      }
    ]
  },
  Thu: {
    splitName: 'Shoulders & Traps',
    scheduleTime: '6:30 PM',
    isRunningDay: false,
    muscles: ['Front Delts', 'Lateral Delts', 'Rear Delts'],
    exercises: [
      {
        id: 'thu-1',
        name: 'Overhead Shoulder Press Machine',
        muscle: 'Front Delts',
        machineNote: 'Handles aligned with ears',
        lastBest: '40kg × 10',
        sets: [
          { id: 's1', weight: 40, reps: 10, done: false },
          { id: 's2', weight: 40, reps: 9, done: false }
        ]
      },
      {
        id: 'thu-2',
        name: 'Lateral Raise Machine',
        muscle: 'Lateral Delts',
        machineNote: 'Lead with elbows, soft wrists',
        lastBest: '25kg × 14',
        sets: [
          { id: 's1', weight: 25, reps: 14, done: false },
          { id: 's2', weight: 25, reps: 12, done: false }
        ]
      }
    ]
  },
  Fri: {
    splitName: 'Upper Hypertrophy',
    scheduleTime: '6:30 PM',
    isRunningDay: false,
    muscles: ['Chest', 'Back', 'Arms'],
    exercises: [
      {
        id: 'fri-1',
        name: 'Seated Chest Press Machine',
        muscle: 'Chest',
        machineNote: 'Explosive press, slow return',
        lastBest: '65kg × 10',
        sets: [
          { id: 's1', weight: 65, reps: 10, done: false },
          { id: 's2', weight: 65, reps: 10, done: false }
        ]
      }
    ]
  },
  Sat: {
    splitName: 'Arms & Conditioning',
    scheduleTime: '6:30 PM',
    isRunningDay: false,
    muscles: ['Biceps', 'Triceps', 'Core'],
    exercises: [
      {
        id: 'sat-1',
        name: 'Cable Bayesian Curl',
        muscle: 'Biceps',
        machineNote: 'Step forward for deep stretch',
        lastBest: '15kg × 12',
        sets: [
          { id: 's1', weight: 15, reps: 12, done: false },
          { id: 's2', weight: 15, reps: 12, done: false }
        ]
      }
    ]
  },
  Sun: {
    splitName: 'Sunday Outdoor / Track Running',
    scheduleTime: '6:30 PM',
    isRunningDay: true,
    muscles: ['Endurance', 'VO2 Max', 'Cadence'],
    exercises: [
      {
        id: 'sun-1',
        name: '5K Steady Zone-2 / Tempo Run',
        muscle: 'Endurance',
        machineNote: 'Conversational nasal pace + 4x100m strides',
        lastBest: '5.0 km @ 5:18 /km',
        sets: [
          { id: 's1', weight: 5.0, reps: 27, done: false },
          { id: 's2', weight: 1.0, reps: 4, done: false }
        ]
      }
    ]
  }
};

const DEFAULT_CHORES = [
  { id: 'c1', title: 'Make bed & air out room', frequency: 'daily', done: false },
  { id: 'c2', title: 'Wash dishes & wipe kitchen counter', frequency: 'daily', done: false },
  { id: 'c3', title: 'Clear work desk & organize cables', frequency: 'daily', done: false },
  { id: 'c4', title: 'Prep 6:30 PM gym bag & shaker bottle', frequency: 'daily', done: false },
  { id: 'c5', title: 'Wash gym clothes & laundry', frequency: 'weekly', day: 'Mon', done: false },
  { id: 'c6', title: 'Vacuum floors & wipe mirrors', frequency: 'weekly', day: 'Wed', done: false },
  { id: 'c7', title: 'Change bedsheets & pillowcases', frequency: 'weekly', day: 'Sun', done: false }
];

const DEFAULT_TASKS = [
  { id: 't1', title: 'Complete top priority deep-work deliverable', priority: true, done: false },
  { id: 't2', title: 'Confirm 6:30 PM training session', priority: true, done: false },
  { id: 't3', title: 'Hit sprouts, eggs & creatine protocol', priority: true, done: false },
  { id: 't4', title: 'Restock eggs & moong sprouts', priority: false, done: false }
];

const VAULT_PREFIX = 'aether_standalone_vault_v1';
const REGISTRY_KEY = 'aether_standalone_registry_v1';
const SESSION_KEY = 'aether_standalone_session_v1';
const DEFAULT_GEMINI_KEY = ''; // key lives on the AETHER backend now — paste a personal key here only as an offline fallback
// AETHER OS backend (auth + vault sync + KRONOS AI proxy).
// Override anytime from the browser console: localStorage.setItem('aether_api_url', 'https://...')
const API_URL = localStorage.getItem('aether_api_url') || import.meta.env.VITE_API_URL || 'https://aether-os-api.onrender.com';
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '1066587627293-vlkh2dvdeqo2mifj7micmj67qesi1h0o.apps.googleusercontent.com';

const getTodayDateStr = () => new Date().toISOString().split('T')[0];

function getMonthDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      day: d,
      dateStr: `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    });
  }
  return cells;
}

function calculatePlatesPerSide(targetKg) {
  const barWeight = 20;
  if (targetKg <= barWeight) return { barOnly: true, plates: [] };
  let perSide = (targetKg - barWeight) / 2;
  const available = [25, 20, 15, 10, 5, 2.5, 1.25];
  const plates = [];
  for (const p of available) {
    while (perSide >= p - 0.001) {
      plates.push(p);
      perSide -= p;
    }
  }
  return { barOnly: false, plates };
}

function loadAccountVault(uid) {
  if (!uid) return null;
  try {
    const key = `${VAULT_PREFIX}_${uid}`;
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const todayStr = getTodayDateStr();
    if (parsed.lastResetDate && parsed.lastResetDate !== todayStr) {
      parsed.nutrition = (parsed.nutrition || DEFAULT_NUTRITION).map((n) => ({ ...n, done: false }));
      parsed.chores = (parsed.chores || DEFAULT_CHORES).map((c) =>
        c.frequency === 'daily' ? { ...c, done: false } : c
      );
      parsed.waterLiters = 0;
      parsed.lastResetDate = todayStr;
      localStorage.setItem(key, JSON.stringify(parsed));
    }
    return parsed;
  } catch {
    return null;
  }
}

// ========================================================================
// MAIN APP COMPONENT
// ========================================================================
function App() {
  const todayStr = useMemo(() => getTodayDateStr(), []);
  const [authUser, setAuthUser] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [authMode, setAuthMode] = useState('login');
  const [loginName, setLoginName] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  const [nowTime, setNowTime] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNowTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const todayKey = useMemo(() => {
    const map = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return map[nowTime.getDay()] || 'Mon';
  }, [nowTime]);

  const formattedHeroDate = nowTime.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase();
  const formattedHeroDay = nowTime.toLocaleDateString('en-US', { weekday: 'long' });
  const formattedHeroClock = nowTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

  // Core Domain States
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [gymPlan, setGymPlan] = useState(DEFAULT_GYM_PLAN);
  const [nutrition, setNutrition] = useState(DEFAULT_NUTRITION);
  const [chores, setChores] = useState(DEFAULT_CHORES);
  const [tasks, setTasks] = useState(DEFAULT_TASKS);
  const [waterLiters, setWaterLiters] = useState(1.5);
  const [readiness, setReadiness] = useState({ sleepHours: 7.5, energy: 8 });
  const [dailyHistory, setDailyHistory] = useState({
    '2026-11-24': 88,
    '2026-11-25': 94,
    '2026-11-27': 91,
    '2026-11-28': 85
  });
  // Progressive-overload engine: per-date workout log { 'YYYY-MM-DD': { [exerciseName]: { muscle, volume, topWeight, topReps } } }
  const [workoutLog, setWorkoutLog] = useState({});
  // Personal records { [exerciseName]: { weight, reps, date } }
  const [prs, setPrs] = useState({});
  // Body weight log { 'YYYY-MM-DD': kg }
  const [bodyWeightLog, setBodyWeightLog] = useState({});

  const [stitchThemeId, setStitchThemeId] = useState('romer');
  const activeStitch = STITCH_THEMES[stitchThemeId] || STITCH_THEMES.romer;

  const [selectedDay, setSelectedDay] = useState(todayKey);
  const [selectedMuscle, setSelectedMuscle] = useState('ALL');
  const [mobileTab, setMobileTab] = useState('all');

  // Modals & Drawers
  const [isEditGymOpen, setIsEditGymOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isKronosOpen, setIsKronosOpen] = useState(false);
  const [plateCalcModal, setPlateCalcModal] = useState(null);

  // Calendar
  const [calMonthDate, setCalMonthDate] = useState(() => ({ year: nowTime.getFullYear(), month: nowTime.getMonth() }));
  const [selectedCalDay, setSelectedCalDay] = useState(todayStr);

  // Inline Edits
  const [renamingExId, setRenamingExId] = useState(null);
  const [addExOpen, setAddExOpen] = useState(false);
  const [addExDraft, setAddExDraft] = useState({ name: '', muscle: 'CHEST', sets: 3 });
  const [bwInput, setBwInput] = useState('');
  const [renameExDraft, setRenameExDraft] = useState('');
  const [editingNutId, setEditingNutId] = useState(null);
  const [nutDraft, setNutDraft] = useState({ name: '', amount: '', protein: 0 });
  const [newNutName, setNewNutName] = useState('');
  const [newNutAmount, setNewNutAmount] = useState('');
  const [newNutProtein, setNewNutProtein] = useState('');

  const [newChoreTitle, setNewChoreTitle] = useState('');
  const [newChoreFreq, setNewChoreFreq] = useState('daily');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState(true);

  const [newMuscleName, setNewMuscleName] = useState('');
  const [newExName, setNewExName] = useState('');
  const [newExMuscle, setNewExMuscle] = useState('');
  const [newExNote, setNewExNote] = useState('');

  const [profileDraft, setProfileDraft] = useState(DEFAULT_PROFILE);

  // Timer
  const [restSeconds, setRestSeconds] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [timerLabel, setTimerLabel] = useState('REST_TIMER');

  // KRONOS AI
  const [geminiApiKey, setGeminiApiKey] = useState(DEFAULT_GEMINI_KEY);
  const [apiKeyStatus, setApiKeyStatus] = useState('untested');
  const [apiKeyMessage, setApiKeyMessage] = useState('');
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    { role: 'assistant', text: 'KRONOS_AGENT // ONLINE. Ask about your 6:30 PM gym split, Sunday running pace, Sprouts/Eggs/Creatine stack, or command me to add items.' }
  ]);

  const workspaceRef = useRef(null);
  const fileImportRef = useRef(null);
  const vaultSyncTimer = useRef(null);

  // Hydrate Vault on Login — server first (Supabase), local cache as fallback
  const applyVault = (v, session) => {
    if (v) {
      setProfile(v.profile || { ...DEFAULT_PROFILE, fullName: session.displayName });
      setGymPlan(v.gymPlan || DEFAULT_GYM_PLAN);
      setNutrition(v.nutrition || DEFAULT_NUTRITION);
      setChores(v.chores || DEFAULT_CHORES);
      setTasks(v.tasks || DEFAULT_TASKS);
      setWaterLiters(typeof v.waterLiters === 'number' ? v.waterLiters : 1.5);
      setReadiness(v.readiness || { sleepHours: 7.5, energy: 8 });
      if (v.dailyHistory) setDailyHistory(v.dailyHistory);
      if (v.workoutLog) setWorkoutLog(v.workoutLog);
      if (v.prs) setPrs(v.prs);
      if (v.bodyWeightLog) setBodyWeightLog(v.bodyWeightLog);
      if (v.aiMessages?.length) setAiMessages(v.aiMessages);
      if (v.geminiApiKey) setGeminiApiKey(v.geminiApiKey);
      if (v.stitchThemeId) setStitchThemeId(v.stitchThemeId);
    } else {
      setProfile({ ...DEFAULT_PROFILE, fullName: session.displayName });
      setGymPlan(DEFAULT_GYM_PLAN);
      setNutrition(DEFAULT_NUTRITION);
      setChores(DEFAULT_CHORES);
      setTasks(DEFAULT_TASKS);
      setWaterLiters(1.5);
    }
  };

  const hydrateVault = (session) => {
    if (!session?.uid) return;
    // local cache renders instantly — but corrupt/incompatible cache data must
    // never crash the app: discard and fall back to defaults
    const safeApply = (v) => {
      try {
        applyVault(v, session);
      } catch (e) {
        console.warn('[AETHER] vault data incompatible — resetting this cache', e);
        try { localStorage.removeItem(`${VAULT_PREFIX}_${session.uid}`); } catch {}
        try { applyVault(null, session); } catch {}
      }
    };
    safeApply(loadAccountVault(session.uid));
    // server vault is the source of truth
    if (session.token) {
      fetch(`${API_URL}/api/vault`, { headers: { Authorization: `Bearer ${session.token}` } })
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then(({ vault }) => {
          if (vault && Object.keys(vault).length) {
            safeApply(vault);
            try { localStorage.setItem(`${VAULT_PREFIX}_${session.uid}`, JSON.stringify(vault)); } catch {}
          }
        })
        .catch(() => {}); // offline — local cache already applied
    }
  };

  useEffect(() => {
    if (!authUser) return;
    if (!authUser.token) {
      // Stale pre-backend session (no JWT) — force fresh sign-in so vault sync & KRONOS work
      localStorage.removeItem(SESSION_KEY);
      setAuthUser(null);
      return;
    }
    hydrateVault(authUser);
  }, []);

  const persistVault = (next = {}) => {
    if (!authUser?.uid) return;
    const payload = {
      profile: next.profile ?? profile,
      gymPlan: next.gymPlan ?? gymPlan,
      nutrition: next.nutrition ?? nutrition,
      chores: next.chores ?? chores,
      tasks: next.tasks ?? tasks,
      waterLiters: next.waterLiters ?? waterLiters,
      readiness: next.readiness ?? readiness,
      dailyHistory: next.dailyHistory ?? dailyHistory,
      workoutLog: next.workoutLog ?? workoutLog,
      prs: next.prs ?? prs,
      bodyWeightLog: next.bodyWeightLog ?? bodyWeightLog,
      aiMessages: next.aiMessages ?? aiMessages,
      geminiApiKey: next.geminiApiKey ?? geminiApiKey,
      stitchThemeId: next.stitchThemeId ?? stitchThemeId,
      lastResetDate: todayStr
    };
    try {
      localStorage.setItem(`${VAULT_PREFIX}_${authUser.uid}`, JSON.stringify(payload));
    } catch {}
    // Debounced server sync (Supabase via AETHER backend) — local write stays instant/offline-safe
    if (authUser.token) {
      clearTimeout(vaultSyncTimer.current);
      const token = authUser.token;
      vaultSyncTimer.current = setTimeout(() => {
        fetch(`${API_URL}/api/vault`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify(payload)
        })
          .then((r) => (r.ok ? console.log('[AETHER] vault synced') : console.warn('[AETHER] vault sync failed', r.status)))
          .catch(() => console.warn('[AETHER] vault sync offline — will retry on next change'));
      }, 800);
    }
  };

  // Auth Handlers
  const startSession = (session) => {
    setAuthUser(session);
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    hydrateVault(session);
  };

  // Real Google Sign-In via Google Identity Services:
  // Google returns a signed ID token → backend verifies it with Google → app JWT issued.
  const handleGoogleAuth = () => {
    const gsi = typeof window !== 'undefined' && window.google?.accounts?.id;
    if (!gsi) {
      setAuthError('Google Sign-In could not load. Check your connection or use email below.');
      return;
    }
    try {
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async (response) => {
          try {
            const res = await fetch(`${API_URL}/api/auth/google-id`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ credential: response.credential })
            });
            const data = await res.json();
            if (!res.ok) { setAuthError(data.error || 'Google Sign-In failed.'); return; }
            startSession({ uid: data.user.uid, email: data.user.email, displayName: data.user.displayName, token: data.token });
          } catch {
            setAuthError('Could not reach AETHER backend. Use email sign-in.');
          }
        }
      });
      window.google.accounts.id.prompt();
    } catch {
      setAuthError('Google Sign-In failed to open. Try again or use email below.');
    }
  };

  const handleEmailPassAuth = async (e) => {
    e.preventDefault();
    setAuthError('');
    const email = loginEmail.trim().toLowerCase();
    const pass = loginPassword.trim();
    const name = loginName.trim() || email.split('@')[0] || 'Athlete';
    if (!email || pass.length < 6) {
      setAuthError('Enter email and a password of at least 6 characters.');
      return;
    }

    // Server-backed auth (bcrypt + JWT + Supabase vault sync)
    try {
      const endpoint = authMode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass, displayName: name })
      });
      const data = await res.json();
      if (!res.ok) { setAuthError(data.error || 'Authentication failed.'); return; }
      startSession({ uid: data.user.uid, email, displayName: data.user.displayName, token: data.token });
      return;
    } catch {
      // Server unreachable → local registry fallback (offline mode)
    }

    const reg = JSON.parse(localStorage.getItem(REGISTRY_KEY) || '{}');
    const passHash = btoa(`${email}::${pass}`);

    if (authMode === 'register') {
      if (reg[email]) {
        setAuthError('Account already exists. Switch to Sign In.');
        return;
      }
      const uid = `usr_${btoa(email).replace(/[^a-zA-Z0-9]/g, '').slice(0, 16)}`;
      reg[email] = { uid, displayName: name, passHash };
      localStorage.setItem(REGISTRY_KEY, JSON.stringify(reg));
      startSession({ uid, email, displayName: name });
    } else {
      const existing = reg[email];
      if (!existing) {
        setAuthError('No account found for this email. Click Create Account first.');
        return;
      }
      if (existing.passHash !== passHash) {
        setAuthError('Incorrect password. Access denied.');
        return;
      }
      startSession({ uid: existing.uid, email, displayName: existing.displayName });
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem(SESSION_KEY);
    setAuthUser(null);
    setIsProfileOpen(false);
    setLoginPassword('');
  };

  // Timer Effect
  useEffect(() => {
    if (!timerActive) return;
    const interval = setInterval(() => {
      setRestSeconds((prev) => {
        if (prev <= 1) {
          setTimerActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerActive]);

  const startTimer = (secs = 90, label = 'REST_TIMER') => {
    setTimerLabel(label);
    setRestSeconds(secs);
    setTimerActive(true);
  };

  // Telemetry Calculations
  const currentDayPlan = gymPlan[selectedDay] || gymPlan.Mon;
  const filteredExercises = selectedMuscle === 'ALL'
    ? currentDayPlan.exercises
    : currentDayPlan.exercises.filter((ex) => ex.muscle === selectedMuscle);

  const dailyChoresList = chores.filter((c) => c.frequency === 'daily');
  const weeklyChoresForDay = chores.filter((c) => c.frequency === 'weekly' && c.day === selectedDay);
  const top3Tasks = tasks.filter((t) => t.priority).slice(0, 3);
  const backlogTasks = tasks.filter((t) => !t.priority);

  const progressStats = useMemo(() => {
    let totalSets = 0, completedSets = 0, totalVolumeKg = 0, totalRunKm = 0;
    currentDayPlan.exercises.forEach((ex) => {
      ex.sets.forEach((s) => {
        totalSets += 1;
        if (s.done) {
          completedSets += 1;
          if (currentDayPlan.isRunningDay) totalRunKm += Number(s.weight) || 0;
          else totalVolumeKg += (Number(s.weight) || 0) * (Number(s.reps) || 0);
        }
      });
    });
    const activeChores = [...dailyChoresList, ...weeklyChoresForDay];
    const choresDone = activeChores.filter((c) => c.done).length;
    const tasksDone = tasks.filter((t) => t.done).length;
    const nutDone = nutrition.filter((n) => n.done).length;
    const loggedProtein = nutrition.filter((n) => n.done).reduce((a, b) => a + (Number(b.protein) || 0), 0);

    const totalAll = totalSets + activeChores.length + tasks.length + nutrition.length;
    const doneAll = completedSets + choresDone + tasksDone + nutDone;
    const percentage = totalAll === 0 ? 0 : Math.round((doneAll / totalAll) * 100);

    return {
      percentage, gymDone: completedSets, gymTotal: totalSets, totalVolumeKg, totalRunKm,
      choresDone, choresTotal: activeChores.length, tasksDone, tasksTotal: tasks.length,
      nutDone, nutTotal: nutrition.length, loggedProtein
    };
  }, [currentDayPlan, dailyChoresList, weeklyChoresForDay, tasks, nutrition]);

  useEffect(() => {
    if (!authUser?.uid) return;
    setDailyHistory((prev) => {
      if (prev[todayStr] === progressStats.percentage) return prev;
      const next = { ...prev, [todayStr]: progressStats.percentage };
      persistVault({ dailyHistory: next });
      return next;
    });
  }, [progressStats.percentage, todayStr, authUser]);

  // Persist KRONOS chat history so conversations survive reloads and follow the user across devices
  useEffect(() => {
    if (!authUser?.uid || !aiMessages.length) return;
    persistVault({ aiMessages });
  }, [aiMessages, authUser?.uid]);

  // Last 7 days of consistency scores for the trend strip
  const last7Trend = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      days.push({ dateStr, day: d.toLocaleDateString('en', { weekday: 'narrow' }), score: dailyHistory[dateStr] ?? 0 });
    }
    return days;
  }, [dailyHistory, todayStr]);

  // Progressive overload: weekly training volume per muscle (kg lifted, last 7 days)
  const weekVolume = useMemo(() => {
    const per = {};
    for (let i = 0; i < 7; i += 1) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dayLog = workoutLog[d.toISOString().split('T')[0]] || {};
      Object.values(dayLog).forEach((e) => { per[e.muscle] = (per[e.muscle] || 0) + e.volume; });
    }
    return Object.entries(per).sort((a, b) => b[1] - a[1]);
  }, [workoutLog, todayStr]);

  // Personal records sorted by load
  const prList = useMemo(
    () => Object.entries(prs).sort((a, b) => Number(b[1].weight) - Number(a[1].weight)).slice(0, 6),
    [prs]
  );

  // Body weight trend (last 10 entries, chronological)
  const bwTrend = useMemo(
    () => Object.entries(bodyWeightLog).sort((a, b) => (a[0] < b[0] ? -1 : 1)).slice(-10),
    [bodyWeightLog]
  );



  const bmiVal = ((Number(profile.weightKg) || 70) / Math.pow((Number(profile.heightCm) || 175) / 100, 2)).toFixed(1);
  const calendarDays = useMemo(() => getMonthDays(calMonthDate.year, calMonthDate.month), [calMonthDate]);
  const monthLabel = new Date(calMonthDate.year, calMonthDate.month, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase();

  // Set & Routine Mutations
  const toggleSetDone = (exId, setId) => {
    let completedNow = false;
    let completedSet = null;
    let completedEx = null;
    const nextPlan = {
      ...gymPlan,
      [selectedDay]: {
        ...currentDayPlan,
        exercises: currentDayPlan.exercises.map((ex) => {
          if (ex.id !== exId) return ex;
          return {
            ...ex,
            sets: ex.sets.map((s) => {
              if (s.id !== setId) return s;
              const nextDone = !s.done;
              if (nextDone) { completedNow = true; completedSet = s; completedEx = ex; }
              return { ...s, done: nextDone };
            })
          };
        })
      }
    };
    setGymPlan(nextPlan);
    persistVault({ gymPlan: nextPlan });
    if (completedNow && !currentDayPlan.isRunningDay) startTimer(90, 'REST_TIMER');

    // Progressive-overload engine: record volume + detect PRs on every completed working set
    if (completedNow && completedSet && !completedSet.isWarmup && completedEx && !currentDayPlan.isRunningDay) {
      const weight = Number(completedSet.weight) || 0;
      const reps = Number(completedSet.reps) || 0;
      if (weight > 0) {
        const vol = weight * reps;
        // 1) daily workout log
        setWorkoutLog((prevLog) => {
          const dayLog = { ...(prevLog[todayStr] || {}) };
          const prevEx = dayLog[completedEx.name] || { muscle: completedEx.muscle, volume: 0, topWeight: 0, topReps: 0 };
          dayLog[completedEx.name] = {
            muscle: completedEx.muscle,
            volume: prevEx.volume + vol,
            topWeight: Math.max(prevEx.topWeight, weight),
            topReps: weight >= prevEx.topWeight ? reps : prevEx.topReps,
          };
          const nextLog = { ...prevLog, [todayStr]: dayLog };
          persistVault({ workoutLog: nextLog });
          return nextLog;
        });
        // 2) PR detection → KRONOS announces it
        setPrs((prevPrs) => {
          const prev = prevPrs[completedEx.name];
          if (!prev || weight > Number(prev.weight)) {
            const nextPrs = { ...prevPrs, [completedEx.name]: { weight, reps, date: todayStr } };
            persistVault({ prs: nextPrs });
            const label = prev ? `PR // ${completedEx.name.toUpperCase()}: ${weight}KG x${reps} (prev ${prev.weight}KG)` : `FIRST LOG // ${completedEx.name.toUpperCase()}: ${weight}KG x${reps}`;
            setAiMessages((prevMsgs) => [...prevMsgs, { role: 'assistant', text: `🔥 ${label} — progressive overload detected. Keep the jump small and clean next week.` }]);
            return nextPrs;
          }
          return prevPrs;
        });
      }
    }
  };

  const adjustSetMetric = (exId, setId, field, delta) => {
    const nextPlan = {
      ...gymPlan,
      [selectedDay]: {
        ...currentDayPlan,
        exercises: currentDayPlan.exercises.map((ex) => {
          if (ex.id !== exId) return ex;
          return {
            ...ex,
            sets: ex.sets.map((s) =>
              s.id === setId ? { ...s, [field]: Math.max(0, Number((Number(s[field]) + delta).toFixed(2))) } : s
            )
          };
        })
      }
    };
    setGymPlan(nextPlan);
    persistVault({ gymPlan: nextPlan });
  };

  const insertWarmupSets = (exId, workingWeight) => {
    const w50 = Math.max(5, Math.round((workingWeight * 0.5) / 2.5) * 2.5);
    const w75 = Math.max(10, Math.round((workingWeight * 0.75) / 2.5) * 2.5);
    const nextPlan = {
      ...gymPlan,
      [selectedDay]: {
        ...currentDayPlan,
        exercises: currentDayPlan.exercises.map((ex) => {
          if (ex.id !== exId) return ex;
          return {
            ...ex,
            sets: [
              { id: `w1-${Date.now()}`, weight: w50, reps: 8, done: false, isWarmup: true },
              { id: `w2-${Date.now() + 1}`, weight: w75, reps: 4, done: false, isWarmup: true },
              ...ex.sets
            ]
          };
        })
      }
    };
    setGymPlan(nextPlan);
    persistVault({ gymPlan: nextPlan });
    setPlateCalcModal(null);
  };

  // AI Ask Handler
  const handleAskAi = async (customText) => {
    const q = (customText || aiInput).trim();
    if (!q || aiLoading) return;
    setAiMessages((prev) => [...prev, { role: 'user', text: q }]);
    if (!customText) setAiInput('');
    setAiLoading(true);

    const ctx = `Athlete:${profile.fullName},${profile.weightKg}kg,Gym:${profile.gymTime},Day:${selectedDay}(${currentDayPlan.splitName}),Protein:${progressStats.loggedProtein}/${profile.targetProtein}g,Water:${waterLiters}L,Score:${progressStats.percentage}%`;
    const sys = 'You are KRONOS AI, coach inside AETHER OS. Reply in <=3 crisp bullets (<60 words). You can ACT on commands by ending your reply with exactly one ACTION:{...} JSON:\n- ADD_FOOD {"type":"ADD_FOOD","name":"...","amount":"...","protein":18}\n- ADD_TASK {"type":"ADD_TASK","title":"..."}\n- ADD_EXERCISE {"type":"ADD_EXERCISE","name":"...","muscle":"CHEST|BACK|LEGS|SHOULDERS|ARMS|CORE","sets":3}\n- COMPLETE_TASK {"type":"COMPLETE_TASK","title":"..."}\n- SET_WATER {"type":"SET_WATER","liters":2.5}\n- LOG_WEIGHT {"type":"LOG_WEIGHT","kg":70.4}\nUse an ACTION whenever the user asks you to add/do/log something.';

    const askKronos = async () => {
      // conversation memory: last 6 turns (excluding the just-asked question)
      const history = aiMessages.slice(-6).map((m) => ({ role: m.role === 'user' ? 'user' : 'model', text: m.text }));
      // 1) AETHER backend proxy — server holds the real key, nothing exposed client-side
      if (authUser?.token) {
        const r = await fetch(`${API_URL}/api/ai/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authUser.token}` },
          body: JSON.stringify({ q, ctx, history })
        });
        const d = await r.json();
        if (r.ok && d.reply) { setApiKeyStatus('valid'); return d.reply; }
        throw new Error(d.error || 'Backend AI unavailable');
      }
      // 2) Personal key fallback (used when backend unreachable or no session token)
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${encodeURIComponent(geminiApiKey.trim())}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `${sys}\nSTATE:${ctx}\nUSER:${q}` }] }],
            generationConfig: { maxOutputTokens: 160, temperature: 0.35 }
          })
        }
      );
      const data = await res.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (!res.ok || !reply) throw new Error('Fallback');
      setApiKeyStatus('valid');
      return reply;
    };

    try {
      const reply = await askKronos();
      {
        let clean = reply;
        const m = reply.match(/ACTION:\s*(\{.*\})/);
        if (m) {
          clean = reply.replace(/ACTION:\s*\{.*\}/, '').trim();
          try {
            const act = JSON.parse(m[1]);
            if (act.type === 'ADD_FOOD' && act.name) {
              const nextNut = [...nutrition, { id: `nut-${Date.now()}`, name: act.name, amount: act.amount || '1 serving', protein: Number(act.protein) || 0, done: false }];
              setNutrition(nextNut);
              persistVault({ nutrition: nextNut });
              clean += `\nEXECUTED // Added ${act.name} to Fuel Stack.`;
            } else if (act.type === 'ADD_TASK' && act.title) {
              const nextTasks = [{ id: `t-${Date.now()}`, title: act.title, priority: top3Tasks.length < 3, done: false }, ...tasks];
              setTasks(nextTasks);
              persistVault({ tasks: nextTasks });
              clean += `\nEXECUTED // Added task "${act.title}".`;
            } else if (act.type === 'COMPLETE_TASK' && act.title) {
              const t = act.title.toLowerCase();
              const nextTasks = tasks.map((x) => (x.title.toLowerCase().includes(t) ? { ...x, done: true } : x));
              const changed = nextTasks.some((x, i) => x.done !== tasks[i].done);
              setTasks(nextTasks);
              persistVault({ tasks: nextTasks });
              clean += changed ? `\nEXECUTED // Task completed.` : `\nNOT_FOUND // No matching task.`;
            } else if (act.type === 'SET_WATER' && Number(act.liters) > 0) {
              const l = Math.min(10, Math.max(0, Number(act.liters)));
              setWaterLiters(l);
              persistVault({ waterLiters: l });
              clean += `\nEXECUTED // Water set to ${l}L.`;
            } else if (act.type === 'LOG_WEIGHT' && Number(act.kg) > 0) {
              const kg = Math.round(Number(act.kg) * 10) / 10;
              const nextProfile = { ...profile, weightKg: kg };
              setProfile(nextProfile);
              const nextWl = { ...bodyWeightLog, [todayStr]: kg };
              setBodyWeightLog(nextWl);
              persistVault({ profile: nextProfile, bodyWeightLog: nextWl });
              clean += `\nEXECUTED // Weight logged: ${kg}kg.`;
            } else if (act.type === 'ADD_EXERCISE' && act.name) {
              const MUSCLES = ['CHEST', 'BACK', 'LEGS', 'SHOULDERS', 'ARMS', 'CORE'];
              const muscle = MUSCLES.includes(String(act.muscle).toUpperCase()) ? String(act.muscle).toUpperCase() : 'ARMS';
              const nSets = Math.min(6, Math.max(1, Number(act.sets) || 3));
              const newEx = { id: `ex-${Date.now()}`, name: act.name, muscle, lastBest: '—', sets: Array.from({ length: nSets }, (_, i) => ({ id: `s${i}-${Date.now()}`, weight: 20, reps: 10, done: false })) };
              const nextPlan = { ...gymPlan, [selectedDay]: { ...currentDayPlan, exercises: [...currentDayPlan.exercises, newEx] } };
              setGymPlan(nextPlan);
              persistVault({ gymPlan: nextPlan });
              clean += `\nEXECUTED // Added ${act.name} (${muscle}) to ${selectedDay}.`;
            }
          } catch {}
        }
        setAiMessages((prev) => [...prev, { role: 'assistant', text: clean }]);
      }
    } catch {
      const fallback = `• TELEMETRY (${selectedDay}): ${progressStats.gymDone}/${progressStats.gymTotal} sets logged, ${progressStats.loggedProtein}g/${profile.targetProtein}g protein, ${waterLiters}L water.\n• ACTION: Complete Sprouts, Boiled Eggs & Creatine before your ${profile.gymTime} training window.`;
      setAiMessages((prev) => [...prev, { role: 'assistant', text: fallback }]);
    } finally {
      setAiLoading(false);
    }
  };

  // ======================================================================
  // LOGIN GATE VIEW
  // ======================================================================
  if (!authUser) {
    return (
      <div className="min-h-screen bg-[#050505] text-[#FAFAFA] flex flex-col justify-between">
        <header className="border-b border-[#18181B] px-6 h-16 flex items-center justify-between max-w-7xl w-full mx-auto">
          <div className="flex items-center gap-3">
            <AetherLogo className="w-7 h-7" />
            <span className="text-base font-semibold tracking-tight text-white">Aether</span>
            <span className="font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 border border-[#27272A] text-zinc-400 rounded">
              PRIVATE_GATE // v5.0
            </span>
          </div>
          <span className="font-mono text-[11px] text-zinc-500 hidden sm:inline">
            ISOLATED_MULTI_ACCOUNT_VAULT
          </span>
        </header>

        <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 px-3 py-1 rounded">
              <Icons.ShieldCheck className="w-3.5 h-3.5" />
              ZERO_LEAKAGE // PER_ACCOUNT_VAULT
            </div>
            <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.035em] text-white leading-[1.08]">
              Private command layer for your daily discipline.
            </h1>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Every athlete account is strictly isolated with its own Google Authentication or private password vault—keeping your 6:30 PM gym splits, Sunday runs, fuel logs, and consistency matrix 100% private.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#09090B] border border-[#27272A] rounded-lg p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#1A1A1E] pb-4">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  {authMode === 'login' ? 'Sign in to Aether OS' : 'Create Private Vault'}
                </h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Isolated workouts, fuel stack &amp; biometrics
                </p>
              </div>
              <KronosAiLogo className="w-8 h-8" />
            </div>

            <button
              type="button"
              onClick={handleGoogleAuth}
              className="w-full py-3 px-4 rounded-md bg-white hover:bg-zinc-200 text-[#050505] font-semibold text-xs sm:text-sm transition-colors cursor-pointer flex items-center justify-center gap-2.5"
            >
              <span>Continue with Google Account</span>
            </button>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-[#1A1A1E]" />
              <span className="shrink mx-3 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                OR_PRIVATE_EMAIL_PASS
              </span>
              <div className="flex-grow border-t border-[#1A1A1E]" />
            </div>

            <form onSubmit={handleEmailPassAuth} className="space-y-3.5">
              {authMode === 'register' && (
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block mb-1">
                    ATHLETE_NAME
                  </label>
                  <input
                    type="text"
                    value={loginName}
                    onChange={(e) => setLoginName(e.target.value)}
                    placeholder="e.g. Rohan"
                    className="w-full bg-[#050505] border border-[#27272A] focus:border-cyan-400 rounded px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
              )}
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block mb-1">
                  ACCOUNT_EMAIL
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full bg-[#050505] border border-[#27272A] focus:border-cyan-400 rounded px-3.5 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                    PRIVATE_PASSWORD
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="font-mono text-[10px] text-cyan-400 cursor-pointer"
                  >
                    {showPassword ? 'HIDE' : 'SHOW'}
                  </button>
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="w-full bg-[#050505] border border-[#27272A] focus:border-cyan-400 rounded px-3.5 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>
              {authError && (
                <div className="p-2.5 rounded bg-red-500/10 border border-red-500/30 font-mono text-[11px] text-red-300">
                  {authError}
                </div>
              )}
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-md bg-[#141418] hover:bg-[#1E1E24] border border-[#27272A] text-white font-semibold text-xs cursor-pointer"
              >
                {authMode === 'login' ? 'Unlock Private Vault →' : 'Create Private Account →'}
              </button>
            </form>

            <div className="pt-2 border-t border-[#1A1A1E] flex items-center justify-between text-xs">
              <span className="text-zinc-500">
                {authMode === 'login' ? 'Need a separate account?' : 'Already have an account?'}
              </span>
              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === 'login' ? 'register' : 'login');
                  setAuthError('');
                }}
                className="font-mono text-[11px] text-cyan-400 hover:underline cursor-pointer"
              >
                {authMode === 'login' ? 'CREATE_ACCOUNT' : 'SIGN_IN'}
              </button>
            </div>
          </div>
        </main>

        <footer className="border-t border-[#141417] py-4 px-6 text-center font-mono text-[10px] text-zinc-600">
          AETHER_OS // STANDALONE DOWNLOADABLE EDITION • STRICT ACCOUNT ISOLATION
        </footer>
      </div>
    );
  }

  // ======================================================================
  // AUTHENTICATED ROMER COMMAND DASHBOARD
  // ======================================================================
  return (
    <div className="min-h-screen bg-[#050505] text-[#FAFAFA] pb-24 lg:pb-14">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 bg-[#050505]/90 backdrop-blur-xl border-b border-[#18181B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AetherLogo className="w-7 h-7" />
            <span className="text-base font-semibold tracking-tight text-white">Aether</span>
            <span className="hidden sm:inline-block font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 border border-[#27272A] text-zinc-400 rounded">
              OS // ULTIMATE
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-zinc-400">
            <button onClick={() => workspaceRef.current?.scrollIntoView({ behavior: 'smooth' })} className="text-white border-b border-white pb-1 cursor-pointer">
              Command
            </button>
            <button onClick={() => setSelectedDay(todayKey)} className="hover:text-white cursor-pointer">
              6:30 PM Gym
            </button>
            <button onClick={() => setSelectedDay('Sun')} className="hover:text-white cursor-pointer">
              Sunday Run
            </button>
            <button
              onClick={() => {
                const order = ['romer', 'indigo', 'emerald'];
                const next = order[(order.indexOf(stitchThemeId) + 1) % order.length];
                setStitchThemeId(next);
                persistVault({ stitchThemeId: next });
              }}
              className="hover:text-white cursor-pointer"
            >
              Theme ({activeStitch.name.split(' ')[2]})
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setProfileDraft({ ...profile });
                setIsProfileOpen(true);
              }}
              className="px-3 py-2 rounded-md bg-[#09090B] hover:bg-[#141417] border border-[#27272A] text-xs font-medium text-zinc-200 cursor-pointer flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{profile.fullName}</span>
            </button>
            <button
              onClick={handleSignOut}
              className="px-3 py-2 rounded-md bg-[#09090B] hover:bg-red-950/40 border border-[#27272A] text-xs font-mono text-zinc-400 hover:text-red-300 cursor-pointer flex items-center gap-1.5"
            >
              <Icons.LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Lock</span>
            </button>
            <button
              onClick={() => setIsKronosOpen(true)}
              className="px-3.5 py-2 rounded-md bg-white hover:bg-zinc-200 text-[#050505] text-xs font-semibold cursor-pointer"
            >
              KRONOS AI
            </button>
          </div>
        </div>
      </header>

      {/* Hero & 3-Column Telemetry Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-widest uppercase text-zinc-500 mb-4">
            <span className="inline-flex items-center gap-1.5 text-zinc-300">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeStitch.accent }} />
              {formattedHeroDay.toUpperCase()} // {formattedHeroDate}
            </span>
            <span>•</span>
            <span className="text-zinc-400 tabular-nums">{formattedHeroClock}</span>
            <span>•</span>
            <span style={{ color: activeStitch.accent }}>GYM_{profile.gymTime}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-medium tracking-[-0.035em] text-white leading-[1.05]">
            The command dashboard for {profile.fullName}.
          </h1>

          <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
            Aether turns your {profile.gymTime} strength splits, Sunday endurance runs, sprouts/eggs/creatine stack, and daily resets into one calm operating layer.
          </p>
        </div>

        {/* 3-Column Telemetry Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 border border-[#1A1A1E] bg-[#08080A] rounded-lg overflow-hidden">
          {/* Left */}
          <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[#1A1A1E] p-5 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-200 uppercase">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: activeStitch.accent }} />
                <span>SYSTEM_HASH</span>
              </div>
              <p className="font-mono text-[10px] text-zinc-500 mt-1 uppercase">
                0x{todayKey.toUpperCase()}92_{profile.fullName.slice(0, 5).toUpperCase()}
              </p>
            </div>

            <div className="pt-2 border-t border-[#141417]">
              <span className="font-mono text-[10px] uppercase text-zinc-500 block">DAILY_DISCIPLINE</span>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-2xl font-medium text-white tabular-nums">{progressStats.percentage}%</span>
                <span className="font-mono text-[10px]" style={{ color: activeStitch.accent }}>ACTV</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#141417]">
              <span className="font-mono text-[10px] uppercase text-zinc-500 block">PROTEIN.FLUX</span>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-2xl font-medium text-white tabular-nums">{progressStats.loggedProtein}g</span>
                <span className="font-mono text-[10px] text-indigo-400">/{profile.targetProtein}g</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#141417]">
              <span className="font-mono text-[10px] uppercase text-zinc-500 block">BIO.READINESS</span>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-2xl font-medium text-white tabular-nums">{readiness.sleepHours}h</span>
                <span className="font-mono text-[10px] text-zinc-500">ENR {readiness.energy}/10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={readiness.energy}
                onChange={(e) => {
                  const next = { ...readiness, energy: Number(e.target.value) };
                  setReadiness(next);
                  persistVault({ readiness: next });
                }}
                className="w-full accent-cyan-400 h-1 bg-[#18181B] rounded mt-2 cursor-pointer"
              />
            </div>
          </div>

          {/* Center Waveform */}
          <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-[#1A1A1E] p-5 flex flex-col justify-between bg-[#070709]">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase">
              <span className="text-zinc-300">OSCILLATION.DELTA // {selectedDay.toUpperCase()}</span>
              <span className="text-zinc-500">WINDOW: {profile.gymTime}</span>
            </div>

            <div className="my-4">
              <svg viewBox="0 0 420 145" className="w-full h-36 overflow-visible">
                <line x1="28" y1="20" x2="415" y2="20" stroke="#141417" strokeWidth="1" />
                <line x1="28" y1="75" x2="415" y2="75" stroke="#141417" strokeWidth="1" />
                <line x1="28" y1="130" x2="415" y2="130" stroke="#141417" strokeWidth="1" />
                <path d="M 28 105 L 85 84 L 145 112 L 210 68 L 265 118 L 330 40 L 395 106 L 415 88" fill="none" stroke="#4F46E5" strokeWidth="1.2" strokeDasharray="2 3" />
                <path d="M 28 124 C 95 118, 135 62, 205 62 C 275 62, 315 128, 375 125 C 395 124, 408 106, 415 90" fill="none" stroke={activeStitch.accent} strokeWidth="1.6" />
                <polygon points="205,58 209,62 205,66 201,62" fill="#050505" stroke={activeStitch.accent} strokeWidth="1.5" />
                <text x="213" y="58" fill={activeStitch.accent} fontSize="7.5" fontFamily="monospace">P_OPTIMA_SYNC // {profile.weightKg}KG</text>
              </svg>
            </div>

            <div className="pt-3 border-t border-[#141417] flex items-center justify-between text-xs">
              <div>
                <span className="font-mono text-[10px] text-zinc-500 uppercase block">ACTIVE_SPLIT</span>
                <span className="text-sm font-medium text-white">{currentDayPlan.splitName}</span>
              </div>
              <span className="font-mono text-[11px] px-3 py-1.5 rounded bg-[#111114] border border-[#27272A] text-zinc-200">
                {progressStats.gymDone}/{progressStats.gymTotal} SETS_DONE
              </span>
            </div>
          </div>

          {/* Right Signal Summary */}
          <div className="lg:col-span-3 p-5 flex flex-col justify-between bg-[#08080A] space-y-3">
            <span className="font-mono text-[10px] uppercase text-zinc-500 block">SIGNAL_SUMMARY</span>
            <div className="space-y-2.5 font-mono text-[11px]">
              <div className="flex items-center justify-between px-3 py-2.5 rounded bg-[#0E0E11] border border-[#1F1F23]">
                <span className="text-zinc-200">{selectedDay === 'Sun' ? 'SUNDAY_RUN' : 'GYM_6:30PM'}</span>
                <span style={{ color: activeStitch.accent }}>{progressStats.gymDone}/{progressStats.gymTotal}</span>
              </div>
              <div className="flex items-center justify-between px-3 py-2.5 rounded bg-[#0E0E11] border border-[#1F1F23]">
                <span className="text-zinc-200">FUEL_STACK</span>
                <span className="text-indigo-300">{progressStats.nutDone}/{progressStats.nutTotal} // {waterLiters}L</span>
              </div>
              <div className="flex items-center justify-between px-3 py-2.5 rounded bg-[#0E0E11] border border-[#1F1F23]">
                <span className="text-zinc-200">ENV_RESET</span>
                <span className="text-zinc-400">{progressStats.choresDone}/{progressStats.choresTotal}</span>
              </div>
            </div>
            <div className="pt-3 border-t border-[#1A1A1E] font-mono text-[10px]">
              <span className="text-zinc-500 block">BMI_TELEMETRY</span>
              <span className="text-zinc-200">{bmiVal} BMI // {profile.weightKg}KG</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main 3-Column Command Workspace */}
      <main ref={workspaceRef} className="max-w-7xl mx-auto px-4 sm:px-6 pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* COLUMN 1: GYM, FUEL STACK & CONSISTENCY CALENDAR */}
          <section className={`lg:col-span-6 space-y-5 ${mobileTab !== 'all' && mobileTab !== 'gym' ? 'hidden lg:block' : 'block'}`}>
            <div className="bg-[#09090B] border border-[#1A1A1E] rounded-lg p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-[#121215] border border-[#27272A]">
                    <Icons.Dumbbell className="w-4 h-4" style={{ color: activeStitch.accent }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-semibold text-white">
                        {currentDayPlan.isRunningDay ? 'Running Telemetry' : 'Gym Engine'}
                      </h2>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded border" style={{ backgroundColor: activeStitch.accentSoft, borderColor: activeStitch.accentBorder, color: activeStitch.accent }}>
                        {currentDayPlan.scheduleTime || '6:30 PM'}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {currentDayPlan.splitName} •{' '}
                      <span className="font-mono text-zinc-200">
                        {currentDayPlan.isRunningDay ? `${progressStats.totalRunKm.toFixed(1)} KM` : `${progressStats.totalVolumeKg.toLocaleString()} KG`}
                      </span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsEditGymOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded bg-white hover:bg-zinc-200 text-[#050505] text-xs font-semibold cursor-pointer"
                >
                  <Icons.Sliders className="w-3.5 h-3.5" />
                  <span>Edit Routine</span>
                </button>
              </div>

              {/* 7-Day Selector */}
              <div className="grid grid-cols-7 gap-1 bg-[#050505] p-1 rounded border border-[#1A1A1E]">
                {DAYS_OF_WEEK.map((d) => {
                  const active = selectedDay === d.key;
                  return (
                    <button
                      key={d.key}
                      onClick={() => { setSelectedDay(d.key); setSelectedMuscle('ALL'); }}
                      className={`py-2 rounded font-mono text-[11px] font-semibold cursor-pointer flex flex-col items-center ${
                        active ? 'bg-white text-[#050505]' : 'text-zinc-400 hover:text-white hover:bg-[#121215]'
                      }`}
                    >
                      <span>{d.short}</span>
                      {todayKey === d.key && (
                        <span className="w-1 h-1 rounded-full mt-1" style={{ backgroundColor: active ? '#050505' : activeStitch.accent }} />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Muscle Filter Pills */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                <button
                  onClick={() => setSelectedMuscle('ALL')}
                  style={selectedMuscle === 'ALL' ? { backgroundColor: activeStitch.accentSoft, color: activeStitch.accent, borderColor: activeStitch.accentBorder } : undefined}
                  className={`px-2.5 py-1 rounded font-mono text-[11px] border cursor-pointer ${selectedMuscle === 'ALL' ? '' : 'bg-[#0E0E11] text-zinc-400 border-[#1F1F23]'}`}
                >
                  ALL ({currentDayPlan.exercises.length})
                </button>
                {currentDayPlan.muscles.map((m) => (
                  <button
                    key={m}
                    onClick={() => setSelectedMuscle(m)}
                    style={selectedMuscle === m ? { backgroundColor: activeStitch.accentSoft, color: activeStitch.accent, borderColor: activeStitch.accentBorder } : undefined}
                    className={`px-2.5 py-1 rounded font-mono text-[11px] border cursor-pointer ${selectedMuscle === m ? '' : 'bg-[#0E0E11] text-zinc-400 border-[#1F1F23]'}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Exercises & Machines */}
            <div className="space-y-3">
              {filteredExercises.map((ex) => {
                const allDone = ex.sets.length > 0 && ex.sets.every((s) => s.done);
                const topSet = ex.sets.reduce((b, s) => (Number(s.weight) > Number(b.weight) ? s : b), ex.sets[0] || { weight: 0, reps: 0 });
                const est1RM = currentDayPlan.isRunningDay ? null : Math.round(Number(topSet.weight) * (1 + Number(topSet.reps) / 30));

                return (
                  <div key={ex.id} className={`bg-[#09090B] border rounded-lg p-5 ${allDone ? 'border-cyan-500/40 bg-[#071013]' : 'border-[#1A1A1E]'}`}>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5 font-mono text-[10px]">
                          <span className="px-2 py-0.5 rounded border uppercase" style={{ backgroundColor: activeStitch.accentSoft, color: activeStitch.accent, borderColor: activeStitch.accentBorder }}>
                            {ex.muscle}
                          </span>
                          <span className="text-zinc-500">PB: <strong className="text-zinc-300">{ex.lastBest}</strong></span>
                          {est1RM && <span className="px-2 py-0.5 rounded bg-[#121215] text-zinc-400 border border-[#27272A]">1RM_{est1RM}KG</span>}
                          {allDone && !currentDayPlan.isRunningDay && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/40">
                              <Icons.TrendingUp className="w-3 h-3" /> +2.5KG_NEXT
                            </span>
                          )}
                        </div>

                        {renamingExId === ex.id ? (
                          <div className="flex items-center gap-2 mt-1">
                            <input
                              type="text"
                              value={renameExDraft}
                              onChange={(e) => setRenameExDraft(e.target.value)}
                              className="flex-1 bg-[#050505] border border-cyan-400 rounded px-2.5 py-1 text-sm text-white focus:outline-none"
                            />
                            <button
                              onClick={() => {
                                const clean = renameExDraft.trim();
                                if (clean) {
                                  const nextPlan = { ...gymPlan, [selectedDay]: { ...currentDayPlan, exercises: currentDayPlan.exercises.map((item) => item.id === ex.id ? { ...item, name: clean } : item) } };
                                  setGymPlan(nextPlan);
                                  persistVault({ gymPlan: nextPlan });
                                }
                                setRenamingExId(null);
                              }}
                              className="p-1.5 rounded bg-white text-black cursor-pointer"
                            >
                              <Icons.Check className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <h3 className="text-base font-medium text-white truncate">{ex.name}</h3>
                            <button onClick={() => { setRenamingExId(ex.id); setRenameExDraft(ex.name); }} className="p-1 text-zinc-500 hover:text-white cursor-pointer">
                              <Icons.Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                const nextPlan = { ...gymPlan, [selectedDay]: { ...currentDayPlan, exercises: currentDayPlan.exercises.filter((item) => item.id !== ex.id) } };
                                setGymPlan(nextPlan);
                                persistVault({ gymPlan: nextPlan });
                              }}
                              className="p-1 text-zinc-600 hover:text-red-400 cursor-pointer"
                            >
                              <Icons.Trash2 className="w-3.5 h-3.5" />
                            </button>
                            {!currentDayPlan.isRunningDay && (
                              <button onClick={() => setPlateCalcModal({ exId: ex.id, name: ex.name, weight: Number(topSet.weight) || 40 })} className="p-1 text-zinc-500 hover:text-white cursor-pointer">
                                <Icons.Disc className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        )}
                        {ex.machineNote && <p className="text-xs text-zinc-500 mt-0.5">{ex.machineNote}</p>}
                      </div>

                      <div className="flex items-center gap-1 font-mono">
                        <button
                          onClick={() => {
                            if (ex.sets.length <= 1) return;
                            const nextPlan = { ...gymPlan, [selectedDay]: { ...currentDayPlan, exercises: currentDayPlan.exercises.map((item) => item.id === ex.id ? { ...item, sets: item.sets.slice(0, -1) } : item) } };
                            setGymPlan(nextPlan);
                            persistVault({ gymPlan: nextPlan });
                          }}
                          className="w-7 h-7 rounded bg-[#111114] text-zinc-400 border border-[#27272A] cursor-pointer"
                        >-</button>
                        <button
                          onClick={() => {
                            const last = ex.sets[ex.sets.length - 1] || { weight: 20, reps: 10 };
                            const nextPlan = { ...gymPlan, [selectedDay]: { ...currentDayPlan, exercises: currentDayPlan.exercises.map((item) => item.id === ex.id ? { ...item, sets: [...item.sets, { id: `s-${Date.now()}`, weight: last.weight, reps: last.reps, done: false }] } : item) } };
                            setGymPlan(nextPlan);
                            persistVault({ gymPlan: nextPlan });
                          }}
                          className="w-7 h-7 rounded bg-[#111114] text-zinc-400 border border-[#27272A] cursor-pointer"
                        >+</button>
                      </div>
                    </div>

                    <div className="space-y-1.5 mt-3">
                      {ex.sets.map((s, idx) => {
                        const pace = currentDayPlan.isRunningDay && Number(s.weight) > 0 ? (Number(s.reps) / Number(s.weight)).toFixed(2) : null;
                        return (
                          <div key={s.id} className={`flex items-center justify-between gap-2 p-2 rounded border ${s.done ? 'bg-cyan-500/[0.08] border-cyan-500/35' : 'bg-[#0E0E11] border-[#1A1A1E]'}`}>
                            <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                              <span>{s.isWarmup ? `W${idx + 1}` : currentDayPlan.isRunningDay ? `LAP_${idx + 1}` : `SET_${idx + 1}`}</span>
                              {pace && <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">{pace}/KM</span>}
                            </div>

                            <div className="flex items-center gap-1 bg-[#050505] px-1.5 py-1 rounded border border-[#1F1F23] font-mono">
                              <button onClick={() => adjustSetMetric(ex.id, s.id, 'weight', currentDayPlan.isRunningDay ? -0.5 : -2.5)} className="w-6 h-6 text-zinc-400 text-xs cursor-pointer">-</button>
                              <span className="text-xs font-medium text-white min-w-[48px] text-center tabular-nums">{s.weight}<span className="text-zinc-500">{currentDayPlan.isRunningDay ? 'km' : 'kg'}</span></span>
                              <button onClick={() => adjustSetMetric(ex.id, s.id, 'weight', currentDayPlan.isRunningDay ? 0.5 : 2.5)} className="w-6 h-6 text-zinc-400 text-xs cursor-pointer">+</button>
                            </div>

                            <div className="flex items-center gap-1 bg-[#050505] px-1.5 py-1 rounded border border-[#1F1F23] font-mono">
                              <button onClick={() => adjustSetMetric(ex.id, s.id, 'reps', -1)} className="w-6 h-6 text-zinc-400 text-xs cursor-pointer">-</button>
                              <span className="text-xs font-medium text-white min-w-[44px] text-center tabular-nums">{s.reps}<span className="text-zinc-500">{currentDayPlan.isRunningDay ? 'm' : 'r'}</span></span>
                              <button onClick={() => adjustSetMetric(ex.id, s.id, 'reps', 1)} className="w-6 h-6 text-zinc-400 text-xs cursor-pointer">+</button>
                            </div>

                            <button
                              onClick={() => toggleSetDone(ex.id, s.id)}
                              className={`w-9 h-8 rounded flex items-center justify-center cursor-pointer ${s.done ? 'bg-white text-[#050505]' : 'bg-[#141418] text-zinc-400 border border-[#27272A]'}`}
                            >
                              <Icons.Check className="w-4 h-4" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Add Custom Exercise */}
            {addExOpen ? (
              <div className="bg-[#09090B] border border-[#27272A] rounded-lg p-4 space-y-2">
                <input
                  value={addExDraft.name}
                  onChange={(e) => setAddExDraft({ ...addExDraft, name: e.target.value })}
                  placeholder="Exercise name (e.g. Incline Dumbbell Press)"
                  className="w-full bg-[#050505] border border-[#27272A] rounded px-3 py-2 text-sm text-white placeholder-zinc-600 outline-none focus:border-zinc-500"
                />
                <div className="flex gap-2">
                  <select
                    value={addExDraft.muscle}
                    onChange={(e) => setAddExDraft({ ...addExDraft, muscle: e.target.value })}
                    className="bg-[#050505] border border-[#27272A] rounded px-2 py-2 text-xs font-mono text-white outline-none cursor-pointer"
                  >
                    {['CHEST', 'BACK', 'LEGS', 'SHOULDERS', 'ARMS', 'CORE'].map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                  <input
                    type="number" min="1" max="6"
                    value={addExDraft.sets}
                    onChange={(e) => setAddExDraft({ ...addExDraft, sets: Number(e.target.value) })}
                    className="w-20 bg-[#050505] border border-[#27272A] rounded px-2 py-2 text-xs font-mono text-white outline-none"
                  />
                  <button
                    onClick={() => {
                      if (!addExDraft.name.trim()) return;
                      const nSets = Math.min(6, Math.max(1, addExDraft.sets || 3));
                      const newEx = { id: `ex-${Date.now()}`, name: addExDraft.name.trim(), muscle: addExDraft.muscle, lastBest: '—', sets: Array.from({ length: nSets }, (_, i) => ({ id: `s${i}-${Date.now()}`, weight: 20, reps: 10, done: false })) };
                      const nextPlan = { ...gymPlan, [selectedDay]: { ...currentDayPlan, exercises: [...currentDayPlan.exercises, newEx] } };
                      setGymPlan(nextPlan);
                      persistVault({ gymPlan: nextPlan });
                      setAddExDraft({ name: '', muscle: 'CHEST', sets: 3 });
                      setAddExOpen(false);
                    }}
                    className="flex-1 py-2 rounded bg-white text-[#050505] text-xs font-semibold cursor-pointer"
                  >ADD TO {selectedDay.toUpperCase()}</button>
                  <button onClick={() => setAddExOpen(false)} className="px-3 py-2 rounded bg-[#111114] text-zinc-400 text-xs border border-[#27272A] cursor-pointer">CANCEL</button>
                </div>
              </div>
            ) : (
              <button onClick={() => setAddExOpen(true)} className="w-full py-2.5 rounded-lg border border-dashed border-[#27272A] text-zinc-500 hover:text-white hover:border-zinc-500 text-xs font-mono cursor-pointer transition-colors">
                + ADD CUSTOM EXERCISE TO {selectedDay.toUpperCase()}
              </button>
            )}

            {/* Progress Engine */}
            <div className="bg-[#09090B] border border-[#1A1A1E] rounded-lg p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded bg-[#121215] border border-[#27272A]">
                    <Icons.TrendingUp className="w-4 h-4" style={{ color: activeStitch.accent }} />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-white">Progress Engine</h2>
                    <p className="font-mono text-[10px] text-zinc-500">7D VOLUME • PRs • BODYWEIGHT</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const prStr = prList.map(([n, p]) => `${n}:${p.weight}kg`).join(', ') || 'none yet';
                    const volStr = weekVolume.map(([m, v]) => `${m}:${Math.round(v)}kg`).join(', ') || 'none yet';
                    const cons = last7Trend.filter((d) => d.score > 0).length;
                    handleAskAi(`WEEKLY REPORT. Consistency: ${cons}/7 days trained. Weekly volume by muscle: ${volStr}. Current PRs: ${prStr}. Protein target: ${profile.targetProtein}g/day. Analyze my week: what is progressing, what is lagging, and give me ONE focus for next week.`);
                  }}
                  className="px-3 py-1.5 rounded font-mono text-[10px] font-semibold cursor-pointer transition-opacity hover:opacity-80"
                  style={{ backgroundColor: activeStitch.accentSoft, color: activeStitch.accent, border: `1px solid ${activeStitch.accentBorder}` }}
                >⚡ WEEKLY REPORT</button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Weekly volume per muscle */}
                <div>
                  <p className="font-mono text-[9px] text-zinc-500 mb-2 tracking-widest">7-DAY VOLUME BY MUSCLE</p>
                  {weekVolume.length === 0 ? (
                    <p className="text-[11px] text-zinc-600 font-mono">Log sets to build your volume chart.</p>
                  ) : (
                    <div className="space-y-1.5">
                      {weekVolume.map(([muscle, vol]) => {
                        const max = weekVolume[0][1] || 1;
                        return (
                          <div key={muscle} className="flex items-center gap-2">
                            <span className="w-16 font-mono text-[10px] text-zinc-400">{muscle}</span>
                            <div className="flex-1 h-3 rounded-sm bg-[#141417] overflow-hidden">
                              <div className="h-full transition-all duration-300" style={{ width: `${Math.round((vol / max) * 100)}%`, backgroundColor: activeStitch.accent, opacity: 0.75 }} />
                            </div>
                            <span className="w-14 text-right font-mono text-[10px] text-zinc-400">{Math.round(vol)}kg</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* PRs + Body weight */}
                <div>
                  <p className="font-mono text-[9px] text-zinc-500 mb-2 tracking-widest">PERSONAL RECORDS</p>
                  {prList.length === 0 ? (
                    <p className="text-[11px] text-zinc-600 font-mono">Complete sets to set your first PRs.</p>
                  ) : (
                    <div className="space-y-1 mb-3">
                      {prList.map(([name, p]) => (
                        <div key={name} className="flex items-center justify-between font-mono text-[10px]">
                          <span className="text-zinc-300 truncate mr-2">{name}</span>
                          <span className="text-zinc-400 whitespace-nowrap"><strong className="text-white">{p.weight}kg</strong> ×{p.reps}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="font-mono text-[9px] text-zinc-500 mb-1.5 tracking-widest">BODYWEIGHT // {profile.weightKg}KG</p>
                  <div className="flex gap-1.5 mb-2">
                    <input
                      type="number" step="0.1" placeholder="today kg"
                      value={bwInput}
                      onChange={(e) => setBwInput(e.target.value)}
                      className="flex-1 bg-[#050505] border border-[#27272A] rounded px-2 py-1.5 text-xs font-mono text-white outline-none focus:border-zinc-500"
                    />
                    <button
                      onClick={() => {
                        const kg = Number(bwInput);
                        if (!(kg > 30 && kg < 300)) return;
                        setBwInput('');
                        const nextWl = { ...bodyWeightLog, [todayStr]: Math.round(kg * 10) / 10 };
                        setBodyWeightLog(nextWl);
                        const nextProfile = { ...profile, weightKg: Math.round(kg * 10) / 10 };
                        setProfile(nextProfile);
                        persistVault({ bodyWeightLog: nextWl, profile: nextProfile });
                      }}
                      className="px-3 py-1.5 rounded bg-white text-[#050505] text-xs font-semibold cursor-pointer"
                    >LOG</button>
                  </div>
                  {bwTrend.length > 1 && (
                    <div className="flex items-end gap-0.5 h-10">
                      {(() => {
                        const vals = bwTrend.map(([, kg]) => Number(kg));
                        const min = Math.min(...vals), max = Math.max(...vals), range = max - min || 1;
                        return bwTrend.map(([ds, kg]) => (
                          <div key={ds} className="flex-1 flex flex-col items-center" title={`${ds}: ${kg}kg`}>
                            <div className="w-full rounded-sm" style={{ height: `${Math.round((8 + ((Number(kg) - min) / range) * 92))}%`, backgroundColor: activeStitch.accent, opacity: 0.7 }} />
                          </div>
                        ));
                      })()}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Daily Fuel Stack */}
            <div className="bg-[#09090B] border border-[#1A1A1E] rounded-lg p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded bg-[#121215] border border-[#27272A]">
                    <Icons.Utensils className="w-4 h-4" style={{ color: activeStitch.accent }} />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-white">Daily Fuel Stack</h2>
                    <p className="font-mono text-[11px] text-zinc-500">{progressStats.loggedProtein}G / {profile.targetProtein}G PROTEIN • AUTO_RESET</p>
                  </div>
                </div>
              </div>

              {/* Hydration Bar */}
              <div className="mb-3 p-3 rounded bg-[#0E0E11] border border-[#1A1A1E]">
                <div className="flex items-center justify-between mb-2 font-mono text-[11px]">
                  <span className="text-zinc-300 flex items-center gap-1.5">
                    <Icons.Droplets className="w-3.5 h-3.5" style={{ color: activeStitch.accent }} />
                    HYDRATION // {waterLiters.toFixed(1)}L / 3.5L
                  </span>
                  <div className="flex gap-1.5">
                    <button onClick={() => { const w = Math.max(0, Number((waterLiters - 0.5).toFixed(1))); setWaterLiters(w); persistVault({ waterLiters: w }); }} className="px-2 py-0.5 rounded bg-[#050505] text-zinc-400 border border-[#27272A] cursor-pointer">-0.5L</button>
                    <button onClick={() => { const w = Math.min(5, Number((waterLiters + 0.5).toFixed(1))); setWaterLiters(w); persistVault({ waterLiters: w }); }} className="px-2.5 py-0.5 rounded bg-white text-[#050505] font-semibold cursor-pointer">+0.5L</button>
                  </div>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#050505] overflow-hidden">
                  <div className="h-full transition-all" style={{ width: `${Math.min(100, Math.round((waterLiters / 3.5) * 100))}%`, backgroundColor: activeStitch.accent }} />
                </div>
              </div>

              <div className="space-y-1.5 mb-3">
                {nutrition.map((item) => (
                  <div key={item.id} className={`p-2.5 rounded border ${item.done ? 'bg-cyan-500/[0.06] border-cyan-500/30' : 'bg-[#0E0E11] border-[#1A1A1E]'}`}>
                    {editingNutId === item.id ? (
                      <div className="space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          <input type="text" value={nutDraft.name} onChange={(e) => setNutDraft({ ...nutDraft, name: e.target.value })} className="bg-[#050505] border border-cyan-400 rounded px-2.5 py-1 text-xs text-white" />
                          <input type="text" value={nutDraft.amount} onChange={(e) => setNutDraft({ ...nutDraft, amount: e.target.value })} className="bg-[#050505] border border-[#27272A] rounded px-2.5 py-1 text-xs text-white" />
                        </div>
                        <div className="flex justify-between items-center font-mono text-[11px]">
                          <input type="number" value={nutDraft.protein} onChange={(e) => setNutDraft({ ...nutDraft, protein: e.target.value })} className="w-20 bg-[#050505] border border-[#27272A] rounded px-2 py-1 text-xs text-white" />
                          <div className="flex gap-1.5">
                            <button
                              onClick={() => {
                                const nextNut = nutrition.map((n) => n.id === item.id ? { ...n, name: nutDraft.name, amount: nutDraft.amount, protein: Number(nutDraft.protein) || 0 } : n);
                                setNutrition(nextNut);
                                setEditingNutId(null);
                                persistVault({ nutrition: nextNut });
                              }}
                              className="px-3 py-1 rounded bg-white text-black text-xs font-semibold cursor-pointer"
                            >Save</button>
                            <button onClick={() => setEditingNutId(null)} className="px-2 py-1 rounded bg-[#141418] text-zinc-400 text-xs cursor-pointer">Cancel</button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2">
                        <button
                          onClick={() => {
                            const nextNut = nutrition.map((n) => n.id === item.id ? { ...n, done: !n.done } : n);
                            setNutrition(nextNut);
                            persistVault({ nutrition: nextNut });
                          }}
                          className="flex items-center gap-3 text-left flex-1 cursor-pointer"
                        >
                          <div className={`w-4 h-4 rounded-sm flex items-center justify-center ${item.done ? 'bg-white text-[#050505]' : 'border border-zinc-600 bg-[#050505]'}`}>
                            {item.done && <Icons.Check className="w-3 h-3" />}
                          </div>
                          <div>
                            <p className={`text-sm ${item.done ? 'line-through text-zinc-500' : 'text-zinc-100'}`}>{item.name}</p>
                            <p className="font-mono text-[10px] text-zinc-500">{item.amount}{item.protein > 0 ? ` // ${item.protein}G PROTEIN` : ''}</p>
                          </div>
                        </button>
                        <div className="flex gap-1">
                          <button onClick={() => { setEditingNutId(item.id); setNutDraft({ name: item.name, amount: item.amount, protein: item.protein }); }} className="p-1.5 text-zinc-500 hover:text-white cursor-pointer">
                            <Icons.Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => { const nextNut = nutrition.filter((n) => n.id !== item.id); setNutrition(nextNut); persistVault({ nutrition: nextNut }); }} className="p-1.5 text-zinc-600 hover:text-red-400 cursor-pointer">
                            <Icons.Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newNutName.trim()) return;
                  const nextNut = [...nutrition, { id: `nut-${Date.now()}`, name: newNutName.trim(), amount: newNutAmount.trim() || '1 serving', protein: Number(newNutProtein) || 0, done: false }];
                  setNutrition(nextNut);
                  setNewNutName('');
                  setNewNutAmount('');
                  setNewNutProtein('');
                  persistVault({ nutrition: nextNut });
                }}
                className="flex flex-wrap sm:flex-nowrap gap-2"
              >
                <input type="text" value={newNutName} onChange={(e) => setNewNutName(e.target.value)} placeholder="Add food..." className="flex-1 bg-[#050505] border border-[#27272A] rounded px-3 py-2 text-xs text-white" />
                <input type="text" value={newNutAmount} onChange={(e) => setNewNutAmount(e.target.value)} placeholder="Amount" className="w-24 bg-[#050505] border border-[#27272A] rounded px-2.5 py-2 text-xs text-white" />
                <input type="number" value={newNutProtein} onChange={(e) => setNewNutProtein(e.target.value)} placeholder="Prot(g)" className="w-20 bg-[#050505] border border-[#27272A] rounded px-2.5 py-2 text-xs text-white" />
                <button type="submit" className="px-3.5 py-2 rounded bg-[#141418] text-white border border-[#27272A] text-xs cursor-pointer">+ Add</button>
              </form>
            </div>

            {/* Consistency Calendar */}
            <div className="bg-[#09090B] border border-[#1A1A1E] rounded-lg p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Icons.CalendarDays className="w-4 h-4" style={{ color: activeStitch.accent }} />
                  <h3 className="text-sm font-semibold text-white">Consistency Matrix</h3>
                </div>
                <div className="flex items-center gap-1.5 font-mono">
                  <button onClick={() => setCalMonthDate((p) => p.month === 0 ? { year: p.year - 1, month: 11 } : { year: p.year, month: p.month - 1 })} className="p-1.5 rounded bg-[#0E0E11] text-zinc-400 border border-[#27272A] cursor-pointer">
                    <Icons.ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[11px] text-zinc-300 min-w-[95px] text-center">{monthLabel}</span>
                  <button onClick={() => setCalMonthDate((p) => p.month === 11 ? { year: p.year + 1, month: 0 } : { year: p.year, month: p.month + 1 })} className="p-1.5 rounded bg-[#0E0E11] text-zinc-400 border border-[#27272A] cursor-pointer">
                    <Icons.ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 font-mono">
                {calendarDays.map((cell, idx) => {
                  if (!cell) return <div key={idx} className="h-10" />;
                  const score = dailyHistory[cell.dateStr] ?? 0;
                  const styleCls = score >= 85 ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-200' : score >= 50 ? 'bg-indigo-500/15 border-indigo-500/40 text-indigo-200' : 'bg-[#050505] border-[#141417] text-zinc-500';
                  return (
                    <button
                      key={cell.dateStr}
                      onClick={() => setSelectedCalDay(cell.dateStr)}
                      className={`h-10 rounded border flex flex-col items-center justify-center cursor-pointer ${styleCls}`}
                    >
                      <span className="text-[11px] font-semibold">{cell.day}</span>
                      <span className="text-[8px]">{score > 0 ? `${score}%` : '--'}</span>
                    </button>
                  );
                })}
              </div>
              {/* 7-Day Trend Strip */}
              <div className="mt-3 pt-3 border-t border-[#141417]">
                <p className="font-mono text-[9px] text-zinc-500 mb-2 tracking-widest">7-DAY TREND</p>
                <div className="flex items-end gap-1.5 h-12">
                  {last7Trend.map((d) => (
                    <div key={d.dateStr} className="flex-1 flex flex-col items-center gap-1" title={`${d.dateStr}: ${d.score}%`}>
                      <div className="w-full rounded-sm bg-[#141417] h-8 flex items-end overflow-hidden">
                        <div
                          className="w-full transition-all duration-300"
                          style={{ height: `${Math.max(d.score, 4)}%`, backgroundColor: d.score >= 85 ? '#22D3EE' : d.score >= 50 ? '#818CF8' : '#3F3F46' }}
                        />
                      </div>
                      <span className="text-[8px] font-mono text-zinc-600">{d.day}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* COLUMN 2: ENVIRONMENT RESET */}
          <section className={`lg:col-span-3 space-y-4 ${mobileTab !== 'all' && mobileTab !== 'cleaning' ? 'hidden lg:block' : 'block'}`}>
            <div className="bg-[#09090B] border border-[#1A1A1E] rounded-lg p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded bg-[#121215] border border-[#27272A]">
                    <Icons.Sparkles className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-white">Environment Reset</h2>
                    <p className="font-mono text-[10px] text-zinc-500">{progressStats.choresDone}/{progressStats.choresTotal} CLEARED</p>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 mb-4">
                <span className="font-mono text-[10px] uppercase text-zinc-500 block">DAILY_RESETS</span>
                {dailyChoresList.map((c) => (
                  <div key={c.id} className={`flex items-center justify-between gap-2 p-2.5 rounded border ${c.done ? 'bg-cyan-500/[0.06] border-cyan-500/25 text-zinc-500' : 'bg-[#0E0E11] border-[#1A1A1E] text-zinc-200'}`}>
                    <button onClick={() => { const next = chores.map((x) => x.id === c.id ? { ...x, done: !x.done } : x); setChores(next); persistVault({ chores: next }); }} className="flex items-center gap-2.5 text-left flex-1 cursor-pointer">
                      <div className={`w-4 h-4 rounded-sm flex items-center justify-center ${c.done ? 'bg-white text-[#050505]' : 'border border-zinc-600 bg-[#050505]'}`}>
                        {c.done && <Icons.Check className="w-3 h-3" />}
                      </div>
                      <span className={`text-xs ${c.done ? 'line-through' : ''}`}>{c.title}</span>
                    </button>
                    <button onClick={() => { const next = chores.filter((x) => x.id !== c.id); setChores(next); persistVault({ chores: next }); }} className="text-zinc-600 hover:text-red-400 p-1 cursor-pointer">
                      <Icons.Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newChoreTitle.trim()) return;
                  const next = [...chores, { id: `c-${Date.now()}`, title: newChoreTitle.trim(), frequency: newChoreFreq, day: newChoreFreq === 'weekly' ? selectedDay : undefined, done: false }];
                  setChores(next);
                  setNewChoreTitle('');
                  persistVault({ chores: next });
                }}
                className="pt-3 border-t border-[#141417] space-y-2"
              >
                <input type="text" value={newChoreTitle} onChange={(e) => setNewChoreTitle(e.target.value)} placeholder="Add cleaning task..." className="w-full bg-[#050505] border border-[#27272A] rounded px-3 py-2 text-xs text-white" />
                <button type="submit" className="w-full bg-[#141418] text-white border border-[#27272A] text-xs py-2 rounded cursor-pointer">+ Add Chore</button>
              </form>
            </div>
          </section>

          {/* COLUMN 3: TASKS */}
          <section className={`lg:col-span-3 space-y-4 ${mobileTab !== 'all' && mobileTab !== 'tasks' ? 'hidden lg:block' : 'block'}`}>
            <div className="bg-[#09090B] border border-[#1A1A1E] rounded-lg p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded bg-[#121215] border border-[#27272A]">
                    <Icons.CheckSquare className="w-4 h-4" style={{ color: activeStitch.accent }} />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-white">Execution Queue</h2>
                    <p className="font-mono text-[10px] text-zinc-500">{progressStats.tasksDone}/{progressStats.tasksTotal} COMPLETED</p>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 mb-4">
                <span className="font-mono text-[10px] uppercase block" style={{ color: activeStitch.accent }}>TOP_3_PRIORITY</span>
                {top3Tasks.map((t) => (
                  <div key={t.id} style={!t.done ? { backgroundColor: activeStitch.accentSoft, borderColor: activeStitch.accentBorder } : undefined} className={`flex items-center justify-between gap-2 p-2.5 rounded border ${t.done ? 'bg-cyan-500/[0.06] border-cyan-500/25 text-zinc-500' : 'text-white'}`}>
                    <button onClick={() => { const next = tasks.map((x) => x.id === t.id ? { ...x, done: !x.done } : x); setTasks(next); persistVault({ tasks: next }); }} className="flex items-center gap-2.5 text-left flex-1 cursor-pointer min-w-0">
                      <div className={`w-4 h-4 rounded-sm flex items-center justify-center ${t.done ? 'bg-white text-[#050505]' : 'border bg-[#050505]'}`} style={!t.done ? { borderColor: activeStitch.accent } : undefined}>
                        {t.done && <Icons.Check className="w-3 h-3" />}
                      </div>
                      <span className={`text-xs truncate ${t.done ? 'line-through' : ''}`}>{t.title}</span>
                    </button>
                    <div className="flex items-center gap-1">
                      {!t.done && (
                        <button onClick={() => startTimer(25 * 60, 'FOCUS_25M')} className="p-1 text-zinc-400 hover:text-white cursor-pointer">
                          <Icons.Play className="w-3 h-3" />
                        </button>
                      )}
                      <button onClick={() => { const next = tasks.filter((x) => x.id !== t.id); setTasks(next); persistVault({ tasks: next }); }} className="text-zinc-600 hover:text-red-400 p-1 cursor-pointer">
                        <Icons.Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 mb-4">
                <span className="font-mono text-[10px] uppercase text-zinc-500 block">BACKLOG_STREAM</span>
                {backlogTasks.map((t) => (
                  <div key={t.id} className="flex items-center justify-between gap-2 p-2.5 rounded border bg-[#0E0E11] border-[#1A1A1E] text-zinc-300">
                    <button onClick={() => { const next = tasks.map((x) => x.id === t.id ? { ...x, done: !x.done } : x); setTasks(next); persistVault({ tasks: next }); }} className="flex items-center gap-2.5 text-left flex-1 cursor-pointer">
                      <div className={`w-4 h-4 rounded-sm flex items-center justify-center ${t.done ? 'bg-white text-[#050505]' : 'border border-zinc-600 bg-[#050505]'}`}>
                        {t.done && <Icons.Check className="w-3 h-3" />}
                      </div>
                      <span className={`text-xs ${t.done ? 'line-through text-zinc-500' : ''}`}>{t.title}</span>
                    </button>
                    <button onClick={() => { const next = tasks.filter((x) => x.id !== t.id); setTasks(next); persistVault({ tasks: next }); }} className="text-zinc-600 hover:text-red-400 p-1 cursor-pointer">
                      <Icons.Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newTaskTitle.trim()) return;
                  const next = [{ id: `t-${Date.now()}`, title: newTaskTitle.trim(), priority: newTaskPriority && top3Tasks.length < 3, done: false }, ...tasks];
                  setTasks(next);
                  setNewTaskTitle('');
                  persistVault({ tasks: next });
                }}
                className="pt-3 border-t border-[#141417] space-y-2"
              >
                <input type="text" value={newTaskTitle} onChange={(e) => setNewTaskTitle(e.target.value)} placeholder="Capture new task..." className="w-full bg-[#050505] border border-[#27272A] rounded px-3 py-2 text-xs text-white" />
                <button type="submit" className="w-full py-2 rounded bg-white text-[#050505] font-semibold text-xs cursor-pointer">+ Add Task</button>
              </form>
            </div>
          </section>
        </div>
      </main>

      {/* Floating Rest / Pomodoro Timer */}
      {restSeconds > 0 && (
        <div className="fixed bottom-20 lg:bottom-6 right-4 z-40 flex items-center gap-3 bg-[#09090B] border px-4 py-3 rounded-lg shadow-2xl" style={{ borderColor: activeStitch.accentBorder }}>
          <Icons.Clock className="w-4 h-4 animate-pulse" style={{ color: activeStitch.accent }} />
          <div className="font-mono">
            <span className="text-[9px] text-zinc-500 block">{timerLabel}</span>
            <span className="text-lg font-semibold text-white">{String(Math.floor(restSeconds / 60)).padStart(2, '0')}:{String(restSeconds % 60).padStart(2, '0')}</span>
          </div>
          <button onClick={() => { setRestSeconds(0); setTimerActive(false); }} className="p-1 text-zinc-500 hover:text-white cursor-pointer">
            <Icons.X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Mobile Bottom Bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#050505]/95 border-t border-[#18181B] px-2 py-1.5 grid grid-cols-5 gap-1 font-mono text-[10px]">
        {[
          { id: 'all', label: 'ALL', Icon: Icons.Layers },
          { id: 'gym', label: 'GYM', Icon: Icons.Dumbbell },
          { id: 'cleaning', label: 'CLEAN', Icon: Icons.Sparkles },
          { id: 'tasks', label: 'TASKS', Icon: Icons.CheckSquare },
          { id: 'kronos', label: 'KRONOS', Icon: Icons.Cpu }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => tab.id === 'kronos' ? setIsKronosOpen(true) : setMobileTab(tab.id)}
            className={`flex flex-col items-center justify-center py-2 rounded cursor-pointer ${mobileTab === tab.id ? 'text-cyan-400 bg-cyan-500/10' : 'text-zinc-500'}`}
          >
            <tab.Icon className="w-4 h-4 mb-0.5" />
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Plate Loader Modal */}
      {plateCalcModal && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
          <div className="bg-[#09090B] border border-[#27272A] w-full max-w-md rounded-lg p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-semibold text-white">Plate Loader // {plateCalcModal.weight}KG</h3>
              <button onClick={() => setPlateCalcModal(null)} className="text-zinc-400 cursor-pointer"><Icons.X className="w-4 h-4" /></button>
            </div>
            <div className="p-4 rounded bg-[#0E0E11] border border-[#1A1A1E] font-mono text-xs">
              {calculatePlatesPerSide(plateCalcModal.weight).barOnly
                ? 'Empty 20kg bar or pin-stack load.'
                : `Per side: ${calculatePlatesPerSide(plateCalcModal.weight).plates.map((p) => `${p}kg`).join(' + ')}`}
            </div>
            <button onClick={() => insertWarmupSets(plateCalcModal.exId, plateCalcModal.weight)} className="w-full py-2.5 rounded bg-white text-[#050505] font-semibold text-xs cursor-pointer">
              + Insert 50% &amp; 75% Warm-Up Sets
            </button>
          </div>
        </div>
      )}

      {/* KRONOS AI Drawer */}
      {isKronosOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-[#09090B] border border-[#27272A] w-full max-w-lg rounded-t-xl sm:rounded-lg max-h-[90vh] flex flex-col overflow-hidden">
            <div className="p-5 border-b border-[#1A1A1E] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <KronosAiLogo className="w-8 h-8" />
                <div>
                  <h2 className="text-sm font-semibold text-white">KRONOS AI // PRO AGENT</h2>
                  <p className="text-xs text-zinc-500">Token-Efficient Telemetry Coach</p>
                </div>
              </div>
              <button onClick={() => setIsKronosOpen(false)} className="text-zinc-400 cursor-pointer"><Icons.X className="w-4 h-4" /></button>
            </div>

            <div className="p-5 overflow-y-auto space-y-3 flex-1 min-h-[200px]">
              {aiMessages.map((m, i) => (
                <div key={i} className={`p-3.5 rounded text-xs whitespace-pre-line ${m.role === 'user' ? 'bg-cyan-500/10 border border-cyan-500/30 text-white ml-8' : 'bg-[#0E0E11] border border-[#1A1A1E] text-zinc-300 mr-6 font-mono text-[11px]'}`}>
                  {m.text}
                </div>
              ))}
              {aiLoading && <div className="font-mono text-[11px] text-zinc-500">PROCESSING_TELEMETRY...</div>}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleAskAi(); }} className="p-4 border-t border-[#1A1A1E] flex gap-2 bg-[#050505]">
              <input type="text" value={aiInput} onChange={(e) => setAiInput(e.target.value)} placeholder="Ask KRONOS AI..." className="flex-1 bg-[#0E0E11] border border-[#27272A] rounded px-3.5 py-2 text-xs text-white" />
              <button type="submit" className="px-4 py-2 rounded bg-white text-[#050505] font-semibold text-xs cursor-pointer">Send</button>
            </form>
          </div>
        </div>
      )}

      {/* Profile Drawer */}
      {isProfileOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-[#09090B] border border-[#27272A] w-full max-w-md rounded-t-xl sm:rounded-lg p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-[#1A1A1E] pb-3">
              <h2 className="text-sm font-semibold text-white">Athlete Biometrics &amp; Vault</h2>
              <button onClick={() => setIsProfileOpen(false)} className="text-zinc-400 cursor-pointer"><Icons.X className="w-4 h-4" /></button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const updated = { ...profileDraft, weightKg: Number(profileDraft.weightKg) || 74.5, heightCm: Number(profileDraft.heightCm) || 178, targetProtein: Number(profileDraft.targetProtein) || 155 };
                setProfile(updated);
                persistVault({ profile: updated });
                setIsProfileOpen(false);
              }}
              className="space-y-3"
            >
              <div>
                <label className="font-mono text-[10px] text-zinc-500 block mb-1">ATHLETE_NAME</label>
                <input type="text" value={profileDraft.fullName} onChange={(e) => setProfileDraft({ ...profileDraft, fullName: e.target.value })} className="w-full bg-[#050505] border border-[#27272A] rounded px-3 py-2 text-xs text-white" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="font-mono text-[10px] text-zinc-500 block mb-1">WEIGHT_KG</label>
                  <input type="number" step="0.1" value={profileDraft.weightKg} onChange={(e) => setProfileDraft({ ...profileDraft, weightKg: e.target.value })} className="w-full bg-[#050505] border border-[#27272A] rounded px-3 py-2 text-xs text-white" />
                </div>
                <div>
                  <label className="font-mono text-[10px] text-zinc-500 block mb-1">HEIGHT_CM</label>
                  <input type="number" value={profileDraft.heightCm} onChange={(e) => setProfileDraft({ ...profileDraft, heightCm: e.target.value })} className="w-full bg-[#050505] border border-[#27272A] rounded px-3 py-2 text-xs text-white" />
                </div>
                <div>
                  <label className="font-mono text-[10px] text-zinc-500 block mb-1">PROTEIN_G</label>
                  <input type="number" value={profileDraft.targetProtein} onChange={(e) => setProfileDraft({ ...profileDraft, targetProtein: e.target.value })} className="w-full bg-[#050505] border border-[#27272A] rounded px-3 py-2 text-xs text-white" />
                </div>
              </div>
              <button type="submit" className="w-full py-2.5 rounded bg-white text-[#050505] font-semibold text-xs cursor-pointer">Save Profile</button>
            </form>

            <button onClick={handleSignOut} className="w-full py-2 rounded bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-medium cursor-pointer">
              Sign Out / Switch Account
            </button>
          </div>
        </div>
      )}

      {/* Routine Editor Modal */}
      {isEditGymOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-[#09090B] border border-[#27272A] w-full max-w-lg rounded-t-xl sm:rounded-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-[#1A1A1E] pb-3">
              <h2 className="text-sm font-semibold text-white">Edit {selectedDay} Routine</h2>
              <button onClick={() => setIsEditGymOpen(false)} className="text-zinc-400 cursor-pointer"><Icons.X className="w-4 h-4" /></button>
            </div>

            <div>
              <label className="font-mono text-[10px] text-zinc-500 block mb-1">SPLIT_NAME</label>
              <input
                type="text"
                value={currentDayPlan.splitName}
                onChange={(e) => {
                  const nextPlan = { ...gymPlan, [selectedDay]: { ...currentDayPlan, splitName: e.target.value } };
                  setGymPlan(nextPlan);
                  persistVault({ gymPlan: nextPlan });
                }}
                className="w-full bg-[#050505] border border-[#27272A] rounded px-3 py-2 text-xs text-white"
              />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newExName.trim()) return;
                const newEx = {
                  id: `ex-${Date.now()}`,
                  name: newExName.trim(),
                  muscle: newExMuscle || currentDayPlan.muscles[0] || 'General',
                  machineNote: newExNote.trim() || 'Controlled tempo',
                  lastBest: '20kg × 12',
                  sets: [{ id: `s-${Date.now()}-1`, weight: 20, reps: 12, done: false }, { id: `s-${Date.now()}-2`, weight: 20, reps: 12, done: false }]
                };
                const nextPlan = { ...gymPlan, [selectedDay]: { ...currentDayPlan, exercises: [...currentDayPlan.exercises, newEx] } };
                setGymPlan(nextPlan);
                setNewExName('');
                setNewExNote('');
                persistVault({ gymPlan: nextPlan });
              }}
              className="space-y-2 bg-[#050505] p-3.5 rounded border border-[#1A1A1E]"
            >
              <span className="font-mono text-[10px] text-zinc-400 block">ADD_MACHINE_OR_EXERCISE</span>
              <input type="text" value={newExName} onChange={(e) => setNewExName(e.target.value)} placeholder="Machine name..." className="w-full bg-[#0E0E11] border border-[#27272A] rounded px-3 py-2 text-xs text-white" />
              <div className="flex gap-2">
                <select value={newExMuscle} onChange={(e) => setNewExMuscle(e.target.value)} className="bg-[#0E0E11] border border-[#27272A] rounded px-2.5 py-2 text-xs text-zinc-200">
                  <option value="">Target Muscle...</option>
                  {currentDayPlan.muscles.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
                <input type="text" value={newExNote} onChange={(e) => setNewExNote(e.target.value)} placeholder="Seat / cue..." className="flex-1 bg-[#0E0E11] border border-[#27272A] rounded px-3 py-2 text-xs text-white" />
                <button type="submit" className="px-3.5 py-2 rounded bg-white text-[#050505] font-semibold text-xs cursor-pointer">+ Add</button>
              </div>
            </form>

            <div className="space-y-1.5">
              {currentDayPlan.exercises.map((ex) => (
                <div key={ex.id} className="flex items-center justify-between p-2.5 rounded bg-[#0E0E11] border border-[#1A1A1E]">
                  <span className="text-xs text-white">{ex.name}</span>
                  <button
                    onClick={() => {
                      const nextPlan = { ...gymPlan, [selectedDay]: { ...currentDayPlan, exercises: currentDayPlan.exercises.filter((x) => x.id !== ex.id) } };
                      setGymPlan(nextPlan);
                      persistVault({ gymPlan: nextPlan });
                    }}
                    className="text-zinc-500 hover:text-red-400 cursor-pointer"
                  >
                    <Icons.Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
