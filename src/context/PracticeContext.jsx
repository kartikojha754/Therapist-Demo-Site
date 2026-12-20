import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEYS = {
  settings: 'model2_settings',
  requests: 'model2_requests',
  clients: 'model2_clients',
};

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

const DEFAULT_SETTINGS = {
  therapistName: 'Dr. Sarah Jenkins, LMFT',
  location: 'Austin, TX • Online across Texas',
  acceptingClients: true,
  availabilityBadge: 'Accepting 2 new couples',
  availabilityLabel: 'Accepting 2 new couples',
  profileImage: '',
  bio: 'With over 8 years of experience in private practice, I offer a calm, grounded space where you don’t have to perform or pretend everything is fine. Whether you’re navigating a rough patch or just feeling distant, we’ll work together at a pace that feels safe for both of you.',
  sessionPrice: '$180',
  sessionDuration: '50 min',
  sessionDescription:
    'A dedicated 50-minute couples session focused on slowing down conflict, rebuilding emotional safety, and communicating clearly.',
  consultEnabled: true,
  consultDuration: '15 min',
  consultDescription:
    'A complimentary 15-minute phone call to ask questions, hear my approach, and see if we feel like a good fit.',
  email: 'hello@sarahjenkinslmft.com',
  phone: '(512) 555-0190',
  officeAddress: '1408 South Congress Ave, Suite 210, Austin, TX 78704',
  practiceHours: 'Tue – Fri · 9:00 AM – 6:00 PM CST',
  additionalOffers: [],
  faqs: [
    {
      id: 'faq-1',
      question: 'Do you accept insurance?',
      answer:
        'I am an out-of-network, private-pay provider ($180 per 50-minute session). Upon request, I can provide a monthly superbill that you may submit to your insurer for potential out-of-network reimbursement.',
    },
    {
      id: 'faq-2',
      question: 'How long are sessions?',
      answer:
        'Standard couples therapy sessions are 50 minutes. We meet weekly or bi-weekly depending on your goals and schedule.',
    },
    {
      id: 'faq-3',
      question: 'Do you offer online or in-person sessions?',
      answer:
        'Both. You can meet with me in person at my South Austin office or join securely online from anywhere in Texas—whatever feels easiest for your week.',
    },
    {
      id: 'faq-4',
      question: 'What happens during the free 15-minute phone consult?',
      answer:
        'It is a brief, pressure-free conversation for us to talk through what brought you in, answer practical questions, and confirm whether working together feels like the right fit.',
    },
  ],
};

function createSeedRequests() {
  const now = Date.now();
  return [
    {
      id: 'req-1',
      names: 'Maya & Sam Patel',
      submittedAt: new Date(now - 2 * HOUR_MS).toISOString(),
      type: 'consult',
      shortType: 'Free 15-min',
      formatShort: 'Online',
      formatFull: 'Online • Texas',
      preferredTime: 'Evenings',
      email: 'maya.patel@example.com',
      phone: '(512) 555-0192',
      note: 'We keep circling the same communication loop around parenting and work schedules. Would love a quick intro call to see if weekly sessions would be a good fit for us.',
      status: 'New',
    },
    {
      id: 'req-2',
      names: 'Claire & David Morales',
      submittedAt: new Date(now - 5 * HOUR_MS).toISOString(),
      type: 'session',
      shortType: 'Full 50-min',
      formatShort: 'In-person',
      formatFull: 'In-person • Austin',
      preferredTime: 'Mornings',
      email: 'claire.morales@example.com',
      phone: '(512) 555-0148',
      note: 'We are ready to begin regular in-person couples therapy in Austin. Both of us have flexible Tuesday and Thursday mornings and want to rebuild closeness after a stressful year.',
      status: 'New',
    },
    {
      id: 'req-3',
      names: 'Tessa & Jordan Brooks',
      submittedAt: new Date(now - 1 * DAY_MS).toISOString(),
      type: 'consult',
      shortType: 'Free 15-min',
      formatShort: 'Online',
      formatFull: 'Online • Texas',
      preferredTime: 'Afternoons',
      email: 'tessa.brooks@example.com',
      phone: '(737) 555-0163',
      note: 'First time trying couples counseling and a little nervous about what to expect. Hoping to ask a few questions during a brief 15-minute phone call.',
      status: 'New',
    },
    {
      id: 'req-4',
      names: 'Noah & Rachel Kim',
      submittedAt: new Date(now - 2 * DAY_MS).toISOString(),
      type: 'session',
      shortType: 'Full 50-min',
      formatShort: 'In-person',
      formatFull: 'In-person • Austin',
      preferredTime: 'Evenings',
      email: 'noah.kim@example.com',
      phone: '(512) 555-0177',
      note: 'Spoke briefly on Thursday and both felt really comfortable with your approach. Ready to move forward with recurring evening sessions starting next week.',
      status: 'Call Scheduled',
    },
  ];
}

const DEFAULT_CLIENTS = [
  {
    id: 'cli-1',
    initials: 'MA',
    names: 'Maya & Alex Rivera',
    email: 'maya.rivera@example.com',
    phone: '(512) 555-0134',
    format: 'Online • TX',
    formatShort: 'Online',
    formatKey: 'online',
    status: 'Active',
    startedAt: 'Oct 2026',
    lastSession: 'Dec 20, 2026',
    nextSession: 'Thu, 10:00 AM',
    sessionsCount: 8,
    notes:
      'Practicing pause-and-repair cues during high-stress weekday evenings. Both partners are showing stronger emotional attunement and quicker de-escalation.',
    history: [
      {
        date: 'Dec 20, 2026',
        summary:
          'Reviewed repair conversation from Tuesday; strong progress on softening startup.',
      },
      {
        date: 'Dec 13, 2026',
        summary:
          'Explored recurring pursue-withdraw cycle around holiday planning.',
      },
      {
        date: 'Dec 6, 2026',
        summary: 'Identified shared values and weekly check-in ritual.',
      },
    ],
  },
  {
    id: 'cli-2',
    initials: 'EC',
    names: 'Elena & Chris Turner',
    email: 'elena.turner@example.com',
    phone: '(512) 555-0189',
    format: 'In-person • Austin',
    formatShort: 'In-person',
    formatKey: 'in-person',
    status: 'Active',
    startedAt: 'Sep 2026',
    lastSession: 'Dec 20, 2026',
    nextSession: 'Sun, 4:00 PM',
    sessionsCount: 11,
    notes:
      'Focusing on rebuilding trust and transparent weekly logistics. Respond especially well to structured speaker-listener exercises in office.',
    history: [
      {
        date: 'Dec 20, 2026',
        summary:
          'Checked in on transparency agreements and shared calendar habits.',
      },
      {
        date: 'Dec 12, 2026',
        summary:
          'Worked through defensiveness triggers during financial discussions.',
      },
    ],
  },
  {
    id: 'cli-3',
    initials: 'DP',
    names: 'Devon & Priya Mehta',
    email: 'priya.mehta@example.com',
    phone: '(737) 555-0122',
    format: 'Online • TX',
    formatShort: 'Online',
    formatKey: 'online',
    status: 'Active',
    startedAt: 'Nov 2026',
    lastSession: 'Dec 18, 2026',
    nextSession: 'Fri, 2:00 PM',
    sessionsCount: 5,
    notes:
      'Navigating transition to remote work and balancing extended family boundaries. Very engaged with between-session reflection prompts.',
    history: [
      {
        date: 'Dec 18, 2026',
        summary: 'Aligned on holiday travel boundaries with extended family.',
      },
      {
        date: 'Dec 11, 2026',
        summary: 'Mapped attachment needs when feeling overwhelmed.',
      },
    ],
  },
  {
    id: 'cli-4',
    initials: 'HL',
    names: 'Hannah & Lucas Brooks',
    email: 'hannah.brooks@example.com',
    phone: '(512) 555-0165',
    format: 'In-person • Austin',
    formatShort: 'In-person',
    formatKey: 'in-person',
    status: 'Active',
    startedAt: 'Aug 2026',
    lastSession: 'Dec 17, 2026',
    nextSession: 'Wed, 11:30 AM',
    sessionsCount: 14,
    notes:
      'Stepping down from weekly to bi-weekly maintenance sessions next month. Consistently using shared stress-reducing conversations.',
    history: [
      {
        date: 'Dec 17, 2026',
        summary: 'Reviewed 4-month progress and discussed bi-weekly cadence.',
      },
      {
        date: 'Dec 10, 2026',
        summary:
          'Strengthened appreciation rituals and weekend reconnection.',
      },
    ],
  },
  {
    id: 'cli-5',
    initials: 'NO',
    names: 'Nadia & Omar Siddiqui',
    email: 'nadia.siddiqui@example.com',
    phone: '(512) 555-0198',
    format: 'Online • TX',
    formatShort: 'Online',
    formatKey: 'online',
    status: 'Inactive',
    startedAt: 'Jul 2026',
    lastSession: 'Nov 28, 2026',
    nextSession: 'Paused',
    sessionsCount: 9,
    notes:
      'Paused for December due to international family travel. Plan to check back in mid-January for a monthly tune-up session.',
    history: [
      {
        date: 'Nov 28, 2026',
        summary:
          'Wrap-up session before December travel pause; created maintenance plan.',
      },
      {
        date: 'Nov 14, 2026',
        summary: 'Practiced naming bids for connection during busy weeks.',
      },
    ],
  },
];

function readStorage(key, fallbackFactory) {
  if (typeof window === 'undefined') {
    return typeof fallbackFactory === 'function' ? fallbackFactory() : fallbackFactory;
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return typeof fallbackFactory === 'function' ? fallbackFactory() : fallbackFactory;
    }
    return JSON.parse(raw);
  } catch {
    return typeof fallbackFactory === 'function' ? fallbackFactory() : fallbackFactory;
  }
}

function generateId(prefix) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function deriveInitials(names) {
  const words = (names || '')
    .replace(/[&,+]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return (words[0]?.slice(0, 2) || 'CP').toUpperCase();
}

export function formatRelativeTime(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString || 'Just now';

  const diffMs = Date.now() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;

  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;

  const diffDays = Math.floor(diffHr / 24);
  if (diffDays === 1) return 'Yesterday';
  return `${diffDays}d ago`;
}

export function getDaysAgo(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 0;
  const diffMs = Math.max(0, Date.now() - date.getTime());
  return Math.floor(diffMs / DAY_MS);
}

const PracticeContext = createContext(null);

export function PracticeProvider({ children }) {
  const [settings, setSettings] = useState(() => ({
    ...DEFAULT_SETTINGS,
    ...readStorage(STORAGE_KEYS.settings, DEFAULT_SETTINGS),
  }));
  const [requests, setRequests] = useState(() =>
    readStorage(STORAGE_KEYS.requests, createSeedRequests),
  );
  const [clients, setClients] = useState(() =>
    readStorage(STORAGE_KEYS.clients, DEFAULT_CLIENTS),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch {
      // Ignore quota errors in private browsing
    }
  }, [settings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.requests, JSON.stringify(requests));
    } catch {
      // Ignore quota errors
    }
  }, [requests]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.clients, JSON.stringify(clients));
    } catch {
      // Ignore quota errors
    }
  }, [clients]);

  const saveSettings = (nextSettings) => {
    setSettings((prev) => {
      const merged = { ...prev, ...nextSettings };
      const availabilityLabel = merged.acceptingClients
        ? merged.availabilityBadge?.trim() || 'Accepting new couples'
        : 'Waitlist Only';
      return { ...merged, availabilityLabel };
    });
  };

  const addRequest = (formData) => {
    const isConsult = formData.sessionType === 'consult';
    const isOffer = formData.sessionType === 'offer';
    const isOnline = (formData.format || 'Online') === 'Online';

    const shortType = isConsult
      ? 'Free 15-min'
      : isOffer
        ? formData.offerTitle || 'Special Offer'
        : 'Full 50-min';

    const newRequest = {
      id: generateId('req'),
      names: formData.names?.trim() || 'New Couple',
      submittedAt: new Date().toISOString(),
      type: isConsult ? 'consult' : 'session',
      shortType,
      offerPrice: formData.offerPrice || '',
      formatShort: isOnline ? 'Online' : 'In-person',
      formatFull: isOnline ? 'Online • Texas' : 'In-person • Austin',
      preferredTime: formData.preferredTime || 'Evenings',
      email: formData.email?.trim() || '',
      phone: formData.phone?.trim() || 'Not provided',
      note:
        formData.note?.trim() ||
        'Requested via website intake form (no additional note provided).',
      status: 'New',
    };

    setRequests((prev) => [newRequest, ...prev]);
    return newRequest;
  };

  const updateRequestStatus = (id, status) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status } : req)),
    );
  };

  const convertRequestToClient = (requestId) => {
    const target = requests.find((req) => req.id === requestId);
    if (!target || target.status === 'Converted') return null;

    const todayLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    const startedLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });
    const isOnline = target.formatShort === 'Online';

    const newClient = {
      id: generateId('cli'),
      initials: deriveInitials(target.names),
      names: target.names,
      email: target.email,
      phone: target.phone,
      format: isOnline ? 'Online • TX' : 'In-person • Austin',
      formatShort: isOnline ? 'Online' : 'In-person',
      formatKey: isOnline ? 'online' : 'in-person',
      status: 'Active',
      startedAt: startedLabel,
      lastSession: 'Not yet',
      nextSession: `Prefers ${target.preferredTime}`,
      sessionsCount: 0,
      notes: target.note || '',
      history: [
        {
          date: todayLabel,
          summary: `Converted from incoming ${target.shortType} inquiry.`,
        },
      ],
    };

    setClients((prev) => [newClient, ...prev]);
    setRequests((prev) =>
      prev.map((req) =>
        req.id === requestId ? { ...req, status: 'Converted' } : req,
      ),
    );
    return newClient;
  };

  const updateClient = (id, updates) => {
    setClients((prev) =>
      prev.map((client) => {
        if (client.id !== id) return client;
        const resolved =
          typeof updates === 'function' ? updates(client) : updates;
        return { ...client, ...resolved };
      }),
    );
  };

  const unreadRequestCount = useMemo(
    () => requests.filter((req) => req.status === 'New').length,
    [requests],
  );

  const value = useMemo(
    () => ({
      settings,
      requests,
      clients,
      unreadRequestCount,
      saveSettings,
      addRequest,
      updateRequestStatus,
      convertRequestToClient,
      updateClient,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [settings, requests, clients, unreadRequestCount],
  );

  return (
    <PracticeContext.Provider value={value}>
      {children}
    </PracticeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePractice() {
  const ctx = useContext(PracticeContext);
  if (!ctx) {
    throw new Error('usePractice must be used within a PracticeProvider');
  }
  return ctx;
}
