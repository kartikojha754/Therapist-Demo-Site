import { useId, useMemo, useState } from 'react';
import {
  Search,
  ChevronDown,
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
import { usePractice } from '../../context/PracticeContext';

const FILTER_PILLS = [
  { id: 'all', label: 'All' },
  { id: 'online', label: 'Online' },
  { id: 'in-person', label: 'In-person' },
  { id: 'inactive', label: 'Inactive' },
];

export function AdminClients() {
  const { clients, updateClient } = usePractice();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [openId, setOpenId] = useState(null);
  const baseId = useId();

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

  const toggleBox = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleUpdateNotes = (id, nextNotes) => {
    updateClient(id, { notes: nextNotes });
  };

  const handleLogSession = (id) => {
    const todayLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    updateClient(id, (client) => ({
      sessionsCount: client.sessionsCount + 1,
      lastSession: todayLabel,
      history: [
        {
          date: todayLabel,
          summary: 'Completed 50-minute couples therapy session.',
        },
        ...client.history,
      ],
    }));
  };

  const handleToggleStatus = (id) => {
    updateClient(id, (client) => {
      const nextStatus = client.status === 'Active' ? 'Inactive' : 'Active';
      return {
        status: nextStatus,
        nextSession:
          nextStatus === 'Inactive'
            ? 'Paused'
            : client.nextSession === 'Paused'
              ? 'To be scheduled'
              : client.nextSession,
      };
    });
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
            Click any couple to expand contact details, history, and private notes
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Compact Frosted Search Input */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C7258]"
              aria-hidden="true"
            />
            <label htmlFor="client-search" className="sr-only">
              Search clients by name or email
            </label>
            <input
              id="client-search"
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

      {/* Separated Floating One-Line Boxes */}
      {filteredClients.length === 0 ? (
        <div className="rounded-2xl border border-white/85 bg-white/70 p-10 text-center backdrop-blur-xl shadow-[0_4px_18px_rgba(31,61,50,0.04)]">
          <p className="text-sm font-medium text-[#1F3D32]">
            No matching couples found.
          </p>
          <p className="mt-1 text-xs text-[#8C7258]">
            Try clearing your search or switching back to All.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredClients.map((client) => {
            const isOpen = openId === client.id;
            const isActive = client.status === 'Active';
            const isOnline = client.formatKey === 'online';
            const buttonId = `${baseId}-client-btn-${client.id}`;
            const panelId = `${baseId}-client-panel-${client.id}`;
            const notesId = `${baseId}-client-notes-${client.id}`;

            return (
              <div
                key={client.id}
                className="overflow-hidden rounded-2xl border border-white/85 bg-white/70 backdrop-blur-xl shadow-[0_4px_18px_rgba(31,61,50,0.04)] transition-all hover:shadow-[0_8px_24px_rgba(31,61,50,0.08)]"
              >
                {/* Collapsed Single-Line Row */}
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleBox(client.id)}
                  className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-white/50 sm:px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1F3D32]"
                >
                  {/* Initials Badge */}
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1F3D32]/10 text-xs font-semibold text-[#1F3D32]"
                  >
                    {client.initials}
                  </span>

                  {/* Couple Names */}
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-[#1F3D32] sm:w-48 sm:flex-none">
                    {client.names}
                  </span>

                  {/* Format Pill */}
                  <span className="hidden shrink-0 items-center gap-1 rounded-full border border-[#C9B79C]/40 bg-[#FAF6F0]/90 px-2.5 py-0.5 text-[11.5px] font-medium text-[#5C6661] sm:inline-flex">
                    {isOnline ? (
                      <Video className="h-3 w-3 text-[#8C7258]" aria-hidden="true" />
                    ) : (
                      <MapPin className="h-3 w-3 text-[#8C7258]" aria-hidden="true" />
                    )}
                    {client.formatShort}
                  </span>

                  {/* Session Count */}
                  <span className="hidden shrink-0 text-xs font-medium text-[#8C7258] md:inline">
                    {client.sessionsCount}{' '}
                    {client.sessionsCount === 1 ? 'session' : 'sessions'}
                  </span>

                  {/* Next / Last Session Date (Right-Aligned) */}
                  <span className="hidden min-w-0 flex-1 truncate text-right text-xs text-[#5C6661] lg:inline">
                    {isActive
                      ? `Next: ${client.nextSession}`
                      : `Last: ${client.lastSession}`}
                  </span>

                  {/* Status Pill */}
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      isActive
                        ? 'bg-[#3E7C61]/15 text-[#3E7C61]'
                        : 'bg-[#8C7258]/15 text-[#8C7258]'
                    }`}
                  >
                    {isActive ? 'Active' : 'Paused'}
                  </span>

                  {/* Rotating Chevron */}
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#8C7258] transition-transform duration-200 motion-reduce:transition-none ${
                      isOpen ? 'rotate-180 text-[#1F3D32]' : ''
                    }`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>

                {/* Inline Expanded Detail Area */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[#1F3D32]/10 bg-[#FAF6F0]/70 px-5 py-5 sm:px-6 space-y-5">
                      {/* 2-Column Detail Grid: Contact Info + Recent Session History */}
                      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                        {/* Left: Contact & Metadata */}
                        <div className="rounded-2xl border border-white/80 bg-white/65 p-4 space-y-2.5 text-sm text-[#1E2623]">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C7258]">
                            Client Details
                          </p>
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Mail className="h-4 w-4 shrink-0 text-[#8C7258]" aria-hidden="true" />
                            <span className="truncate">{client.email}</span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <Phone className="h-4 w-4 shrink-0 text-[#8C7258]" aria-hidden="true" />
                            <span>{client.phone}</span>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#5C6661] pt-1">
                            <span className="inline-flex items-center gap-1.5">
                              {isOnline ? (
                                <Video className="h-3.5 w-3.5 text-[#8C7258]" aria-hidden="true" />
                              ) : (
                                <MapPin className="h-3.5 w-3.5 text-[#8C7258]" aria-hidden="true" />
                              )}
                              {client.format}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-[#8C7258]" aria-hidden="true" />
                              Since {client.startedAt}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-[#8C7258]" aria-hidden="true" />
                              {client.sessionsCount}{' '}
                              {client.sessionsCount === 1 ? 'session' : 'sessions'}
                            </span>
                          </div>
                        </div>

                        {/* Right: Recent Session History */}
                        <div className="rounded-2xl border border-white/80 bg-white/65 p-4">
                          <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C7258]">
                            Recent Session History
                          </p>
                          <ul className="space-y-2 max-h-36 overflow-y-auto pr-1">
                            {client.history.map((entry, idx) => (
                              <li
                                key={`${entry.date}-${idx}`}
                                className="rounded-xl border border-white/80 bg-[#FAF6F0]/75 px-3 py-2 text-xs"
                              >
                                <p className="font-semibold text-[#1F3D32]">
                                  {entry.date}
                                </p>
                                <p className="mt-0.5 leading-relaxed text-[#5C6661]">
                                  {entry.summary}
                                </p>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Private Therapist Notes */}
                      <div>
                        <div className="mb-1.5 flex items-center justify-between">
                          <label
                            htmlFor={notesId}
                            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C7258]"
                          >
                            Private Therapist Notes
                          </label>
                          <span className="text-[11px] text-[#3E7C61]">
                            Saved locally
                          </span>
                        </div>
                        <textarea
                          id={notesId}
                          rows={2}
                          value={client.notes}
                          onChange={(e) =>
                            handleUpdateNotes(client.id, e.target.value)
                          }
                          placeholder="Add private clinical notes or focus areas..."
                          className="w-full rounded-2xl border border-[#C9B79C]/50 bg-white/80 p-3.5 text-sm leading-relaxed text-[#1E2623] placeholder:text-[#8C7258]/70 focus:border-[#1F3D32] focus:outline-none focus:ring-2 focus:ring-[#1F3D32]/15"
                        />
                      </div>

                      {/* Quick Action Buttons */}
                      <div className="flex flex-col gap-2.5 border-t border-[#1F3D32]/10 pt-4 sm:flex-row sm:items-center">
                        <button
                          type="button"
                          onClick={() => handleLogSession(client.id)}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F3D32] px-4 py-2 text-xs font-semibold text-[#FAF6F0] shadow-sm transition-all hover:bg-[#162C24] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32]"
                        >
                          <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Log Completed Session</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleToggleStatus(client.id)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#8C7258]/30 bg-white/75 px-4 py-2 text-xs font-medium text-[#1E2623] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32]"
                        >
                          {isActive ? (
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
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default AdminClients;
