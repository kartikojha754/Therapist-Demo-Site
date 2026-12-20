import { useMemo, useState } from 'react';
import {
  Search,
  Video,
  MapPin,
  Calendar,
  Mail,
  Phone,
  Clock,
  PlusCircle,
  PauseCircle,
  PlayCircle,
} from 'lucide-react';
import { GlassModal } from '../components/GlassModal';

const FILTER_PILLS = [
  { id: 'all', label: 'All' },
  { id: 'online', label: 'Online' },
  { id: 'in-person', label: 'In-person' },
  { id: 'inactive', label: 'Inactive' },
];

const INITIAL_CLIENTS = [
  {
    id: 'cli-1',
    initials: 'MA',
    names: 'Maya & Alex Rivera',
    email: 'maya.rivera@example.com',
    phone: '(512) 555-0134',
    format: 'Online • TX',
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

export function AdminClients2() {
  const [clients, setClients] = useState(INITIAL_CLIENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(null);

  const filteredClients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return clients.filter((client) => {
      const matchesQuery =
        !q ||
        client.names.toLowerCase().includes(q) ||
        client.email.toLowerCase().includes(q);

      if (!matchesQuery) return false;
      if (activeFilter === 'online') {
        return client.status === 'Active' && client.formatKey === 'online';
      }
      if (activeFilter === 'in-person') {
        return client.status === 'Active' && client.formatKey === 'in-person';
      }
      if (activeFilter === 'inactive') {
        return client.status === 'Inactive';
      }
      return true;
    });
  }, [clients, searchQuery, activeFilter]);

  const selectedClient = useMemo(
    () => clients.find((c) => c.id === selectedId) || null,
    [clients, selectedId],
  );

  const handleUpdateNotes = (id, nextNotes) => {
    setClients((prev) =>
      prev.map((c) => (c.id === id ? { ...c, notes: nextNotes } : c)),
    );
  };

  const handleLogSession = (id) => {
    const todayLabel = 'Dec 20, 2026';
    setClients((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              sessionsCount: c.sessionsCount + 1,
              lastSession: todayLabel,
              history: [
                {
                  date: todayLabel,
                  summary: 'Completed 50-minute couples therapy session.',
                },
                ...c.history,
              ],
            }
          : c,
      ),
    );
  };

  const handleToggleStatus = (id) => {
    setClients((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const nextStatus = c.status === 'Active' ? 'Inactive' : 'Active';
        return {
          ...c,
          status: nextStatus,
          nextSession:
            nextStatus === 'Inactive'
              ? 'Paused'
              : c.nextSession === 'Paused'
                ? 'To be scheduled'
                : c.nextSession,
        };
      }),
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Controls Row: Title, Search, Filter Pills */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#1F3D32]">
            Active Clients
          </h1>
          <p className="mt-1 text-sm text-[#8C7258]">
            Manage ongoing couples, session history, and private clinical notes
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Compact Frosted Search Input */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C7258]"
              aria-hidden="true"
            />
            <label htmlFor="client2-search" className="sr-only">
              Search clients by name or email
            </label>
            <input
              id="client2-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name or email..."
              className="w-full sm:w-56 rounded-full border border-white/80 bg-white/65 py-2 pl-10 pr-4 text-xs text-[#1E2623] placeholder:text-[#8C7258]/80 backdrop-blur-xl shadow-[0_6px_20px_rgba(31,61,50,0.05)] focus:border-[#1F3D32] focus:outline-none focus:ring-2 focus:ring-[#1F3D32]/15"
            />
          </div>

          {/* Minimal Glass Filter Pills */}
          <div
            role="group"
            aria-label="Filter clients"
            className="inline-flex max-w-full overflow-x-auto self-start rounded-full border border-white/80 bg-white/55 p-1 backdrop-blur-xl shadow-[0_8px_24px_rgba(31,61,50,0.06)] sm:self-auto"
          >
            {FILTER_PILLS.map((pill) => {
              const isActive = activeFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(pill.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] ${
                    isActive
                      ? 'bg-[#1F3D32] text-[#FAF6F0] shadow-sm'
                      : 'text-[#5C6661] hover:bg-white/60 hover:text-[#1F3D32]'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3-Column Frosted Card Grid */}
      {filteredClients.length === 0 ? (
        <div className="rounded-3xl border border-white/80 bg-white/65 p-10 text-center backdrop-blur-lg shadow-[0_6px_24px_rgba(31,61,50,0.05)]">
          <p className="text-sm font-medium text-[#1F3D32]">
            No matching couples found.
          </p>
          <p className="mt-1 text-xs text-[#8C7258]">
            Try clearing your search or switching back to All.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredClients.map((client) => {
            const isActive = client.status === 'Active';
            const isOnline = client.formatKey === 'online';

            return (
              <button
                key={client.id}
                type="button"
                onClick={() => setSelectedId(client.id)}
                className="group flex flex-col justify-between rounded-3xl border border-white/80 bg-white/65 p-5 text-left backdrop-blur-lg shadow-[0_6px_24px_rgba(31,61,50,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/75 hover:shadow-[0_12px_32px_rgba(31,61,50,0.09)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32]"
              >
                <div>
                  {/* Header: Initials Avatar + Names + Status Pill */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        aria-hidden="true"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1F3D32]/10 text-xs font-semibold text-[#1F3D32]"
                      >
                        {client.initials}
                      </span>
                      <div className="min-w-0">
                        <h2 className="truncate text-base font-semibold text-[#1F3D32]">
                          {client.names}
                        </h2>
                        <p className="truncate text-xs text-[#8C7258]">
                          Since {client.startedAt}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        isActive
                          ? 'bg-[#3E7C61]/15 text-[#3E7C61]'
                          : 'bg-[#8C7258]/15 text-[#8C7258]'
                      }`}
                    >
                      {isActive ? 'Active' : 'Paused'}
                    </span>
                  </div>

                  {/* Compact 2-Row Metadata */}
                  <div className="mt-4 space-y-2 text-xs text-[#5C6661]">
                    <div className="flex items-center gap-2">
                      {isOnline ? (
                        <Video className="h-3.5 w-3.5 shrink-0 text-[#8C7258]" aria-hidden="true" />
                      ) : (
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8C7258]" aria-hidden="true" />
                      )}
                      <span>{client.format}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#8C7258]" aria-hidden="true" />
                      <span>Last session: {client.lastSession}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Line: Next Session Pill + Session Count */}
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#1F3D32]/10 pt-3.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                      isActive
                        ? 'bg-[#FAF6F0] border border-[#C9B79C]/40 text-[#1F3D32]'
                        : 'bg-[#8C7258]/10 text-[#8C7258]'
                    }`}
                  >
                    <Calendar className="h-3 w-3 text-[#8C7258]" aria-hidden="true" />
                    {isActive ? `Next: ${client.nextSession}` : 'On pause'}
                  </span>

                  <span className="text-xs font-medium text-[#8C7258]">
                    {client.sessionsCount}{' '}
                    {client.sessionsCount === 1 ? 'session' : 'sessions'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Client Detail Modal (Reusing GlassModal.jsx) */}
      <GlassModal
        isOpen={Boolean(selectedClient)}
        onClose={() => setSelectedId(null)}
        eyebrow={
          selectedClient
            ? `${selectedClient.status === 'Active' ? 'Active Couple' : 'Paused Couple'} • Since ${selectedClient.startedAt}`
            : ''
        }
        title={selectedClient?.names}
      >
        {selectedClient && (
          <div className="space-y-5">
            {/* Contact & Format Summary */}
            <div className="grid grid-cols-1 gap-3 rounded-2xl border border-white/80 bg-[#FAF6F0]/80 p-4 text-sm text-[#1E2623] sm:grid-cols-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="h-4 w-4 shrink-0 text-[#8C7258]" aria-hidden="true" />
                <span className="truncate">{selectedClient.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#8C7258]" aria-hidden="true" />
                <span>{selectedClient.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                {selectedClient.formatKey === 'online' ? (
                  <Video className="h-4 w-4 shrink-0 text-[#8C7258]" aria-hidden="true" />
                ) : (
                  <MapPin className="h-4 w-4 shrink-0 text-[#8C7258]" aria-hidden="true" />
                )}
                <span>{selectedClient.format}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Calendar className="h-4 w-4 shrink-0 text-[#8C7258]" aria-hidden="true" />
                <span>
                  {selectedClient.sessionsCount} completed{' '}
                  {selectedClient.sessionsCount === 1 ? 'session' : 'sessions'}
                </span>
              </div>
            </div>

            {/* Editable Private Therapist Notes */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="therapist-private-notes-2"
                  className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C7258]"
                >
                  Private Therapist Notes
                </label>
                <span className="text-[11px] text-[#3E7C61]">Saved locally</span>
              </div>
              <textarea
                id="therapist-private-notes-2"
                rows={3}
                value={selectedClient.notes}
                onChange={(e) =>
                  handleUpdateNotes(selectedClient.id, e.target.value)
                }
                placeholder="Add private clinical notes or focus areas..."
                className="w-full rounded-2xl border border-[#C9B79C]/50 bg-white/80 p-3.5 text-sm leading-relaxed text-[#1E2623] placeholder:text-[#8C7258]/70 focus:border-[#1F3D32] focus:outline-none focus:ring-2 focus:ring-[#1F3D32]/15"
              />
            </div>

            {/* Recent Session History */}
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C7258]">
                Recent Session History
              </p>
              <ul className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {selectedClient.history.map((entry, idx) => (
                  <li
                    key={`${entry.date}-${idx}`}
                    className="rounded-xl border border-white/80 bg-white/70 px-3.5 py-2.5 text-xs"
                  >
                    <p className="font-semibold text-[#1F3D32]">{entry.date}</p>
                    <p className="mt-0.5 leading-relaxed text-[#5C6661]">
                      {entry.summary}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-col gap-2.5 border-t border-[#1F3D32]/10 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => handleLogSession(selectedClient.id)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F3D32] px-4 py-2.5 text-xs font-semibold text-[#FAF6F0] shadow-sm transition-all hover:bg-[#162C24] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32]"
                >
                  <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Log Completed Session</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleToggleStatus(selectedClient.id)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#8C7258]/30 bg-white/70 px-4 py-2.5 text-xs font-medium text-[#1E2623] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32]"
                >
                  {selectedClient.status === 'Active' ? (
                    <>
                      <PauseCircle className="h-3.5 w-3.5 text-[#8C7258]" aria-hidden="true" />
                      <span>Set Inactive</span>
                    </>
                  ) : (
                    <>
                      <PlayCircle className="h-3.5 w-3.5 text-[#3E7C61]" aria-hidden="true" />
                      <span>Set Active</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="rounded-full border border-[#1F3D32]/15 px-4 py-2.5 text-xs font-medium text-[#5C6661] transition-colors hover:bg-white/70 hover:text-[#1F3D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32]"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </GlassModal>
    </div>
  );
}

export default AdminClients2;
