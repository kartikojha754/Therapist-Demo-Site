import { useEffect, useId, useMemo, useState } from 'react';
import {
  ChevronDown,
  Mail,
  Phone,
  Video,
  MapPin,
  Clock,
  CheckCircle2,
  CalendarCheck,
  UserPlus,
  XCircle,
} from 'lucide-react';

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'consult', label: 'Free Consults' },
  { id: 'session', label: 'Full Sessions' },
  { id: 'accepted', label: 'Accepted' },
];

const SUMMARY_WINDOWS = [
  { id: 'today', label: 'Today' },
  { id: '7days', label: 'Last 7 Days' },
  { id: 'all', label: 'All Time' },
];

const INITIAL_REQUESTS = [
  {
    id: 'req-1',
    names: 'Maya & Sam Patel',
    submittedAt: '2h ago',
    daysAgo: 0,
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
    submittedAt: '5h ago',
    daysAgo: 0,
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
    submittedAt: 'Yesterday',
    daysAgo: 1,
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
    submittedAt: '2d ago',
    daysAgo: 2,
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

function getStatusBadgeClasses(status) {
  switch (status) {
    case 'New':
      return 'bg-[#B87D4B]/15 text-[#B87D4B]';
    case 'Call Scheduled':
      return 'bg-[#1F3D32]/12 text-[#1F3D32]';
    case 'Converted':
      return 'bg-[#3E7C61]/15 text-[#3E7C61]';
    case 'Declined':
      return 'bg-[#8C7258]/15 text-[#8C7258]';
    default:
      return 'bg-[#1F3D32]/10 text-[#1F3D32]';
  }
}

export function AdminRequests({ onPendingCountChange }) {
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [activeFilter, setActiveFilter] = useState('all');
  const [summaryWindow, setSummaryWindow] = useState('7days');
  const [openId, setOpenId] = useState(null);
  const baseId = useId();

  const newCount = useMemo(
    () => requests.filter((req) => req.status === 'New').length,
    [requests],
  );

  const summaryCounts = useMemo(() => {
    const inWindow = requests.filter((req) => {
      if (summaryWindow === 'today') return req.daysAgo === 0;
      if (summaryWindow === '7days') return req.daysAgo <= 7;
      return true;
    });

    return {
      total: inWindow.length,
      freeConsults: inWindow.filter((req) => req.type === 'consult').length,
      paidSessions: inWindow.filter((req) => req.type === 'session').length,
      awaiting: inWindow.filter((req) => req.status === 'New').length,
    };
  }, [requests, summaryWindow]);

  useEffect(() => {
    onPendingCountChange?.(newCount);
  }, [newCount, onPendingCountChange]);

  const filteredRequests = useMemo(() => {
    return requests.filter((req) => {
      if (activeFilter === 'consult') return req.type === 'consult';
      if (activeFilter === 'session') return req.type === 'session';
      if (activeFilter === 'accepted') {
        return req.status === 'Call Scheduled' || req.status === 'Converted';
      }
      return true;
    });
  }, [requests, activeFilter]);

  const toggleRow = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const updateRequestStatus = (id, nextStatus) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: nextStatus } : req)),
    );
  };

  return (
    <div className="space-y-5">
      {/* Slim Header Row & Glass Pill Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold tracking-tight text-[#1F3D32]">
          Incoming Requests
        </h1>

        <div
          role="group"
          aria-label="Filter incoming requests"
          className="inline-flex max-w-full overflow-x-auto self-start rounded-full border border-white/80 bg-white/55 p-1 backdrop-blur-xl shadow-[0_8px_24px_rgba(31,61,50,0.06)] sm:self-auto"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] ${
                  isActive
                    ? 'bg-[#1F3D32] text-[#FAF6F0] shadow-sm'
                    : 'text-[#5C6661] hover:bg-white/60 hover:text-[#1F3D32]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Request Summary Strip */}
      <section
        aria-label="Request volume summary"
        className="rounded-2xl border border-white/80 bg-white/55 p-4 backdrop-blur-lg shadow-[0_6px_20px_rgba(31,61,50,0.04)]"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C7258]">
            Request Summary
          </p>

          <div
            role="group"
            aria-label="Summary timeframe"
            className="inline-flex self-start rounded-full border border-white/80 bg-white/60 p-0.5 backdrop-blur-md sm:self-auto"
          >
            {SUMMARY_WINDOWS.map((win) => {
              const isActive = summaryWindow === win.id;
              return (
                <button
                  key={win.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSummaryWindow(win.id)}
                  className={`rounded-full px-3 py-1 text-[11.5px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] ${
                    isActive
                      ? 'bg-[#1F3D32] text-[#FAF6F0] shadow-sm'
                      : 'text-[#5C6661] hover:text-[#1F3D32]'
                  }`}
                >
                  {win.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <div className="rounded-xl border border-white/75 bg-white/65 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-[#8C7258]">Total Requests</p>
            <p className="mt-1 text-xl font-semibold text-[#1F3D32]">
              {summaryCounts.total}
            </p>
          </div>

          <div className="rounded-xl border border-white/75 bg-white/65 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-[#8C7258]">Paid Sessions</p>
            <p className="mt-1 text-xl font-semibold text-[#1F3D32]">
              {summaryCounts.paidSessions}
            </p>
          </div>

          <div className="rounded-xl border border-white/75 bg-white/65 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-[#8C7258]">Free Consults</p>
            <p className="mt-1 text-xl font-semibold text-[#3E7C61]">
              {summaryCounts.freeConsults}
            </p>
          </div>

          <div className="rounded-xl border border-white/75 bg-white/65 px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-[#8C7258]">Awaiting Action</p>
            <p className="mt-1 flex items-center gap-1.5 text-xl font-semibold text-[#B87D4B]">
              <span>{summaryCounts.awaiting}</span>
              {summaryCounts.awaiting > 0 && (
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#B87D4B]"
                />
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Unified Frosted Inbox Container */}
      <div className="overflow-hidden rounded-3xl border border-white/85 bg-white/75 backdrop-blur-xl shadow-[0_8px_32px_rgba(31,61,50,0.06)] divide-y divide-[#1F3D32]/10">
        {filteredRequests.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-medium text-[#1F3D32]">
              No requests in this filter right now.
            </p>
            <p className="mt-1 text-xs text-[#8C7258]">
              Switch back to All to view every incoming inquiry.
            </p>
          </div>
        ) : (
          filteredRequests.map((req) => {
            const isOpen = openId === req.id;
            const isNew = req.status === 'New';
            const isConsult = req.type === 'consult';
            const isOnline = req.formatShort === 'Online';
            const buttonId = `${baseId}-btn-${req.id}`;
            const panelId = `${baseId}-panel-${req.id}`;

            return (
              <div key={req.id}>
                {/* Single-Line Collapsed Row Trigger */}
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleRow(req.id)}
                  className={`flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors sm:px-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1F3D32] ${
                    isOpen ? 'bg-[#FAF6F0]/60' : 'hover:bg-white/60'
                  }`}
                >
                  {/* Unread Dot */}
                  <span
                    aria-label={isNew ? 'Unread request' : undefined}
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      isNew ? 'bg-[#1F3D32]' : 'bg-transparent'
                    }`}
                  />

                  {/* Couple Name */}
                  <span
                    className={`w-36 shrink-0 truncate text-sm sm:w-44 ${
                      isNew
                        ? 'font-semibold text-[#1F3D32]'
                        : 'font-medium text-[#1E2623]'
                    }`}
                  >
                    {req.names}
                  </span>

                  {/* Compact Type Badge */}
                  <span
                    className={`hidden shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold sm:inline-flex ${
                      isConsult
                        ? 'bg-[#C9B79C]/35 text-[#8C7258]'
                        : 'bg-[#1F3D32]/12 text-[#1F3D32]'
                    }`}
                  >
                    {req.shortType}
                  </span>

                  {/* Single-Line Truncated Intake Note Preview */}
                  <span className="min-w-0 flex-1 truncate text-sm text-[#5C6661]">
                    {req.note}
                  </span>

                  {/* Format Label */}
                  <span className="hidden shrink-0 text-xs font-medium text-[#8C7258] md:inline">
                    {req.formatShort}
                  </span>

                  {/* Right-Aligned Timestamp */}
                  <span className="shrink-0 text-xs text-[#8C7258] tabular-nums">
                    {req.submittedAt}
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

                {/* Inline Smoothly Expanding Detail Drawer */}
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
                    <div className="border-t border-[#1F3D32]/10 bg-[#FAF6F0]/70 px-5 py-5 sm:px-9">
                      {/* Status & Mobile Type Pill */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStatusBadgeClasses(req.status)}`}
                          >
                            {req.status}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold sm:hidden ${
                              isConsult
                                ? 'bg-[#C9B79C]/35 text-[#8C7258]'
                                : 'bg-[#1F3D32]/12 text-[#1F3D32]'
                            }`}
                          >
                            {req.shortType}
                          </span>
                        </div>

                        {req.status === 'Converted' && (
                          <span
                            role="status"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3E7C61]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Converted to active client
                          </span>
                        )}
                      </div>

                      {/* Full Contact & Preferences */}
                      <div className="grid grid-cols-1 gap-2.5 rounded-2xl border border-white/80 bg-white/65 p-4 text-sm text-[#1E2623] sm:grid-cols-2 lg:grid-cols-4">
                        <div className="flex items-center gap-2 min-w-0">
                          <Mail className="h-4 w-4 shrink-0 text-[#8C7258]" aria-hidden="true" />
                          <span className="truncate">{req.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 shrink-0 text-[#8C7258]" aria-hidden="true" />
                          <span>{req.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {isOnline ? (
                            <Video className="h-4 w-4 shrink-0 text-[#8C7258]" aria-hidden="true" />
                          ) : (
                            <MapPin className="h-4 w-4 shrink-0 text-[#8C7258]" aria-hidden="true" />
                          )}
                          <span>{req.formatFull}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 shrink-0 text-[#8C7258]" aria-hidden="true" />
                          <span>Prefers {req.preferredTime}</span>
                        </div>
                      </div>

                      {/* Complete Intake Note */}
                      <p className="mt-4 text-sm leading-relaxed text-[#1E2623]">
                        {req.note}
                      </p>

                      {/* Action Buttons */}
                      <div className="mt-5 flex flex-col gap-2.5 border-t border-[#1F3D32]/10 pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                          <button
                            type="button"
                            disabled={req.status === 'Call Scheduled'}
                            onClick={() =>
                              updateRequestStatus(req.id, 'Call Scheduled')
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F3D32] px-4 py-2 text-xs font-semibold text-[#FAF6F0] shadow-sm transition-all hover:bg-[#162C24] active:scale-[0.98] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32]"
                          >
                            <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Accept &amp; Schedule Call</span>
                          </button>

                          <button
                            type="button"
                            disabled={req.status === 'Converted'}
                            onClick={() =>
                              updateRequestStatus(req.id, 'Converted')
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#3E7C61]/30 bg-[#3E7C61]/15 px-4 py-2 text-xs font-semibold text-[#1F3D32] transition-all hover:bg-[#3E7C61]/25 active:scale-[0.98] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E7C61]"
                          >
                            <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Convert to Client</span>
                          </button>
                        </div>

                        <button
                          type="button"
                          disabled={req.status === 'Declined'}
                          onClick={() => updateRequestStatus(req.id, 'Declined')}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#8C7258]/30 px-4 py-2 text-xs font-medium text-[#8C7258] transition-colors hover:bg-[#8C7258]/10 hover:text-[#1E2623] disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C7258]"
                        >
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Decline</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default AdminRequests;
