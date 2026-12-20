import { useMemo, useState } from 'react';
import {
  DollarSign,
  Clock,
  CheckCircle2,
  CalendarDays,
  Video,
  MapPin,
  Phone,
  Check,
} from 'lucide-react';

const SESSION_RATE = 180;

const TIMEFRAMES = [
  { id: 'month', label: 'This Month', basePaid: 16, baseOnline: 10, baseInPerson: 6, delta: '+12% vs last month' },
  { id: '30days', label: 'Last 30 Days', basePaid: 19, baseOnline: 12, baseInPerson: 7, delta: '+8% vs prior 30d' },
  { id: 'quarter', label: 'Quarter', basePaid: 52, baseOnline: 33, baseInPerson: 19, delta: '+16% vs last quarter' },
];

const INITIAL_PAYMENT_LOG = [
  {
    id: 'sess-101',
    couple: 'Elena & Chris T.',
    date: 'Dec 20, 2026',
    format: 'In-person',
    amount: SESSION_RATE,
    status: 'Pending',
  },
  {
    id: 'sess-102',
    couple: 'Maya & Alex R.',
    date: 'Dec 20, 2026',
    format: 'Online',
    amount: SESSION_RATE,
    status: 'Paid',
  },
  {
    id: 'sess-103',
    couple: 'Devon & Priya M.',
    date: 'Dec 18, 2026',
    format: 'Online',
    amount: SESSION_RATE,
    status: 'Pending',
  },
  {
    id: 'sess-104',
    couple: 'Hannah & Lucas B.',
    date: 'Dec 17, 2026',
    format: 'In-person',
    amount: SESSION_RATE,
    status: 'Paid',
  },
  {
    id: 'sess-105',
    couple: 'Nadia & Omar S.',
    date: 'Dec 16, 2026',
    format: 'Online',
    amount: SESSION_RATE,
    status: 'Pending',
  },
];

const TODAY_SESSIONS = [
  {
    id: 'today-1',
    time: '10:00 AM',
    couple: 'Maya & Alex R.',
    sessionType: '50-min Session',
    format: 'Online',
    amountLabel: '$180',
    status: 'Paid',
  },
  {
    id: 'today-2',
    time: '1:30 PM',
    couple: 'Sam & Jordan K.',
    sessionType: 'Free Consult',
    format: 'Phone',
    amountLabel: '$0',
    status: 'Free',
  },
  {
    id: 'today-3',
    time: '4:00 PM',
    couple: 'Elena & Chris T.',
    sessionType: '50-min Session',
    format: 'In-person',
    amountLabel: '$180',
    status: 'Pending',
  },
];

const BASE_WEEKLY_SERIES = {
  month: [
    { label: 'Nov 16', collected: 720, pending: 0 },
    { label: 'Nov 23', collected: 540, pending: 0 },
    { label: 'Nov 30', collected: 900, pending: 0 },
    { label: 'Dec 7', collected: 720, pending: 0 },
    { label: 'Dec 14', collected: 720, pending: 0 },
    { label: 'Dec 20', collected: 0, pending: 0, isCurrentWeek: true },
  ],
  '30days': [
    { label: 'Wk 1', collected: 720, pending: 0 },
    { label: 'Wk 2', collected: 900, pending: 0 },
    { label: 'Wk 3', collected: 540, pending: 0 },
    { label: 'Wk 4', collected: 900, pending: 0 },
    { label: 'Wk 5', collected: 720, pending: 0 },
    { label: 'This Wk', collected: 0, pending: 0, isCurrentWeek: true },
  ],
  quarter: [
    { label: 'Oct W2', collected: 1440, pending: 0 },
    { label: 'Oct W4', collected: 1620, pending: 0 },
    { label: 'Nov W2', collected: 1800, pending: 0 },
    { label: 'Nov W4', collected: 1440, pending: 0 },
    { label: 'Dec W1', collected: 1620, pending: 0 },
    { label: 'Dec W3', collected: 0, pending: 0, isCurrentWeek: true },
  ],
};

function formatCurrency(amount) {
  return `$${amount.toLocaleString('en-US')}`;
}

export function AdminHome() {
  const [timeframeId, setTimeframeId] = useState('month');
  const [paymentLog, setPaymentLog] = useState(INITIAL_PAYMENT_LOG);

  const activeTimeframe =
    TIMEFRAMES.find((tf) => tf.id === timeframeId) || TIMEFRAMES[0];

  const metrics = useMemo(() => {
    const logPaidRows = paymentLog.filter((row) => row.status === 'Paid');
    const logPendingRows = paymentLog.filter((row) => row.status === 'Pending');

    const totalPaidCount = activeTimeframe.basePaid + logPaidRows.length;
    const collectedIncome = totalPaidCount * SESSION_RATE;

    const pendingCount = logPendingRows.length;
    const pendingIncome = pendingCount * SESSION_RATE;

    const onlineCompleted =
      activeTimeframe.baseOnline +
      logPaidRows.filter((row) => row.format === 'Online').length;
    const inPersonCompleted =
      activeTimeframe.baseInPerson +
      logPaidRows.filter((row) => row.format === 'In-person').length;
    const totalCompleted = onlineCompleted + inPersonCompleted;
    const onlinePct =
      totalCompleted > 0 ? Math.round((onlineCompleted / totalCompleted) * 100) : 0;

    const currentWeekCollected = logPaidRows.reduce((sum, r) => sum + r.amount, 0);
    const currentWeekPending = logPendingRows.reduce((sum, r) => sum + r.amount, 0);

    const weeklyBars = BASE_WEEKLY_SERIES[timeframeId].map((bar) =>
      bar.isCurrentWeek
        ? {
            ...bar,
            collected: currentWeekCollected + 360,
            pending: currentWeekPending,
          }
        : bar,
    );

    const maxBarTotal = Math.max(
      ...weeklyBars.map((b) => b.collected + b.pending),
      900,
    );

    return {
      totalPaidCount,
      collectedIncome,
      pendingCount,
      pendingIncome,
      onlineCompleted,
      inPersonCompleted,
      totalCompleted,
      onlinePct,
      inPersonPct: 100 - onlinePct,
      weeklyBars,
      maxBarTotal,
    };
  }, [paymentLog, activeTimeframe, timeframeId]);

  const handleMarkPaid = (id) => {
    setPaymentLog((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status: 'Paid' } : row)),
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Greeting & Timeframe Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-[#1F3D32]">
            Good afternoon, Dr. Jenkins
          </h1>
          <p className="mt-1 text-sm text-[#8C7258]">
            Sunday, Dec 20 &bull; Austin, TX
          </p>
        </div>

        {/* Compact Glass Timeframe Switcher */}
        <div
          role="group"
          aria-label="Analytics timeframe"
          className="inline-flex self-start rounded-full border border-white/80 bg-white/55 p-1 backdrop-blur-xl shadow-[0_8px_24px_rgba(31,61,50,0.06)] sm:self-auto"
        >
          {TIMEFRAMES.map((tf) => {
            const isActive = tf.id === timeframeId;
            return (
              <button
                key={tf.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setTimeframeId(tf.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] ${
                  isActive
                    ? 'bg-[#1F3D32] text-[#FAF6F0] shadow-sm'
                    : 'text-[#5C6661] hover:bg-white/60 hover:text-[#1F3D32]'
                }`}
              >
                {tf.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 1 — 4 Dedicated Analytics KPI Cards */}
      <section
        aria-label="Key practice metrics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {/* KPI 1: Collected Income */}
        <div className="rounded-3xl border border-white/80 bg-white/65 p-5 backdrop-blur-lg shadow-[0_6px_24px_rgba(31,61,50,0.05)]">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.11em] text-[#8C7258]">
              Collected Income
            </p>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-[#1F3D32]/10 text-[#1F3D32]">
              <DollarSign className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-[#1F3D32]">
            {formatCurrency(metrics.collectedIncome)}
          </p>
          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5C6661]">
            <span>{metrics.totalPaidCount} paid &times; $180</span>
            <span className="font-medium text-[#3E7C61]">{activeTimeframe.delta}</span>
          </p>
        </div>

        {/* KPI 2: Pending Payments */}
        <div className="rounded-3xl border border-white/80 bg-white/65 p-5 backdrop-blur-lg shadow-[0_6px_24px_rgba(31,61,50,0.05)]">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.11em] text-[#8C7258]">
              Pending Payments
            </p>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-[#B87D4B]/15 text-[#B87D4B]">
              <Clock className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-[#B87D4B]">
            {formatCurrency(metrics.pendingIncome)}
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-[#5C6661]">
            <span className="h-2 w-2 rounded-full bg-[#B87D4B]" aria-hidden="true" />
            <span>
              {metrics.pendingCount === 0
                ? 'All recent sessions settled'
                : `${metrics.pendingCount} unpaid ${metrics.pendingCount === 1 ? 'session' : 'sessions'}`}
            </span>
          </p>
        </div>

        {/* KPI 3: Completed Sessions */}
        <div className="rounded-3xl border border-white/80 bg-white/65 p-5 backdrop-blur-lg shadow-[0_6px_24px_rgba(31,61,50,0.05)]">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.11em] text-[#8C7258]">
              Completed Sessions
            </p>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-[#3E7C61]/15 text-[#3E7C61]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-[#1F3D32]">
            {metrics.totalCompleted}
          </p>
          <p className="mt-2 text-xs text-[#5C6661]">
            {metrics.onlineCompleted} Online &bull; {metrics.inPersonCompleted} In-person
          </p>
        </div>

        {/* KPI 4: Upcoming This Week */}
        <div className="rounded-3xl border border-white/80 bg-white/65 p-5 backdrop-blur-lg shadow-[0_6px_24px_rgba(31,61,50,0.05)]">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.11em] text-[#8C7258]">
              Upcoming This Week
            </p>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-[#C9B79C]/35 text-[#8C7258]">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-[#1F3D32]">
            6
          </p>
          <p className="mt-2 text-xs text-[#5C6661]">
            4 Couples &bull; 2 Free Consults
          </p>
        </div>
      </section>

      {/* Row 2 — 2/3 + 1/3 Main Split Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left (2/3): Income Breakdown Glass Card */}
        <section
          aria-labelledby="income-breakdown-heading"
          className="rounded-3xl border border-white/80 bg-white/65 p-6 backdrop-blur-lg shadow-[0_6px_24px_rgba(31,61,50,0.05)] lg:col-span-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                id="income-breakdown-heading"
                className="text-lg font-semibold text-[#1F3D32]"
              >
                Income Breakdown
              </h2>
              <p className="text-xs text-[#8C7258]">
                Weekly collected vs. pending revenue (last 6 periods)
              </p>
            </div>

            {/* 2-Pill Legend */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1F3D32]/15 bg-white/75 px-3 py-1 text-xs font-medium text-[#1F3D32]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#1F3D32]" aria-hidden="true" />
                Collected
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9B79C]/50 bg-white/75 px-3 py-1 text-xs font-medium text-[#8C7258]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#C9B79C]" aria-hidden="true" />
                Pending
              </span>
            </div>
          </div>

          {/* 6-Week Stacked Bar Chart */}
          <div className="mt-6 rounded-2xl border border-white/70 bg-white/60 px-4 pt-6 pb-4">
            <div className="grid h-48 grid-cols-6 items-end gap-3 sm:gap-5">
              {metrics.weeklyBars.map((bar) => {
                const total = bar.collected + bar.pending;
                const totalHeightPct = Math.max(
                  Math.round((total / metrics.maxBarTotal) * 100),
                  8,
                );
                const collectedSharePct =
                  total > 0 ? Math.round((bar.collected / total) * 100) : 100;
                const pendingSharePct = 100 - collectedSharePct;

                return (
                  <div
                    key={bar.label}
                    className="group flex h-full flex-col items-center justify-end"
                  >
                    <span className="mb-1.5 text-[11px] font-medium text-[#5C6661] opacity-80 transition-opacity group-hover:opacity-100">
                      {formatCurrency(total)}
                    </span>

                    <div
                      className="flex w-full max-w-[44px] flex-col justify-end overflow-hidden rounded-t-xl rounded-b-md bg-[#1F3D32]/5 transition-all duration-300"
                      style={{ height: `${totalHeightPct}%` }}
                      title={`${bar.label}: ${formatCurrency(bar.collected)} collected, ${formatCurrency(bar.pending)} pending`}
                    >
                      {bar.pending > 0 && (
                        <div
                          className="w-full bg-[#C9B79C] transition-all duration-300"
                          style={{ height: `${pendingSharePct}%` }}
                        />
                      )}
                      {bar.collected > 0 && (
                        <div
                          className="w-full bg-[#1F3D32] transition-all duration-300 group-hover:bg-[#2B5244]"
                          style={{ height: `${collectedSharePct}%` }}
                        />
                      )}
                    </div>

                    <span className="mt-2.5 text-[11px] font-medium text-[#8C7258]">
                      {bar.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Format Split Horizontal Ratio Bar */}
          <div className="mt-5">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-[#1F3D32]">
                Online across TX &middot; {metrics.onlineCompleted} ({metrics.onlinePct}%)
              </span>
              <span className="text-[#8C7258]">
                In-person Austin &middot; {metrics.inPersonCompleted} ({metrics.inPersonPct}%)
              </span>
            </div>
            <div className="mt-2 flex h-2.5 w-full overflow-hidden rounded-full bg-[#C9B79C]/35">
              <div
                className="h-full rounded-l-full bg-[#1F3D32] transition-all duration-300"
                style={{ width: `${metrics.onlinePct}%` }}
              />
              <div
                className="h-full rounded-r-full bg-[#C9B79C] transition-all duration-300"
                style={{ width: `${metrics.inPersonPct}%` }}
              />
            </div>
          </div>
        </section>

        {/* Right (1/3): Today's Sessions Glass Card */}
        <section
          aria-labelledby="todays-sessions-heading"
          className="rounded-3xl border border-white/80 bg-white/65 p-6 backdrop-blur-lg shadow-[0_6px_24px_rgba(31,61,50,0.05)]"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2
                id="todays-sessions-heading"
                className="text-lg font-semibold text-[#1F3D32]"
              >
                Today&rsquo;s Sessions
              </h2>
              <p className="text-xs text-[#8C7258]">3 appointments scheduled</p>
            </div>
            <span className="rounded-full bg-[#1F3D32]/10 px-2.5 py-1 text-[11px] font-semibold text-[#1F3D32]">
              Dec 20
            </span>
          </div>

          <ul className="mt-5 space-y-3">
            {TODAY_SESSIONS.map((session) => {
              const statusStyle =
                session.status === 'Paid'
                  ? 'bg-[#3E7C61]/15 text-[#3E7C61]'
                  : session.status === 'Pending'
                    ? 'bg-[#B87D4B]/15 text-[#B87D4B]'
                    : 'bg-[#C9B79C]/35 text-[#8C7258]';

              const FormatIcon =
                session.format === 'Online'
                  ? Video
                  : session.format === 'In-person'
                    ? MapPin
                    : Phone;

              return (
                <li
                  key={session.id}
                  className="rounded-2xl border border-white/80 bg-white/75 p-4 shadow-[0_2px_10px_rgba(31,61,50,0.03)]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-[#8C7258]">
                        {session.time}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#1E2623]">
                        {session.couple}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusStyle}`}
                    >
                      {session.status}
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11.5px] text-[#5C6661]">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF6F0] px-2.5 py-0.5 border border-[#C9B79C]/35 font-medium text-[#1F3D32]">
                      <FormatIcon className="h-3 w-3 text-[#8C7258]" aria-hidden="true" />
                      {session.format}
                    </span>
                    <span>{session.sessionType}</span>
                    <span>&bull;</span>
                    <span className="font-medium text-[#1E2623]">
                      {session.amountLabel}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* Row 3 — Interactive Recent Session Payment Log */}
      <section
        aria-labelledby="payment-log-heading"
        className="rounded-3xl border border-white/80 bg-white/65 p-6 backdrop-blur-lg shadow-[0_6px_24px_rgba(31,61,50,0.05)]"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              id="payment-log-heading"
              className="text-lg font-semibold text-[#1F3D32]"
            >
              Recent Session Payment Log
            </h2>
            <p className="text-xs text-[#8C7258]">
              Mark pending sessions paid to update your collected income in real time
            </p>
          </div>
          <span className="text-xs font-medium text-[#5C6661]">
            Private pay rate: <strong className="text-[#1F3D32]">$180 / 50 min</strong>
          </span>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#C9B79C]/25 bg-white/80">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#1F3D32]/10 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C7258]">
                <th className="px-5 py-3.5">Couple</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Format</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F3D32]/10">
              {paymentLog.map((row) => {
                const isPaid = row.status === 'Paid';
                return (
                  <tr
                    key={row.id}
                    className="transition-colors hover:bg-[#FAF6F0]/60"
                  >
                    <td className="px-5 py-3.5 font-medium text-[#1E2623]">
                      {row.couple}
                    </td>
                    <td className="px-5 py-3.5 text-[#5C6661]">{row.date}</td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF6F0] px-2.5 py-0.5 text-xs font-medium text-[#1F3D32] border border-[#C9B79C]/35">
                        {row.format === 'Online' ? (
                          <Video className="h-3 w-3 text-[#8C7258]" aria-hidden="true" />
                        ) : (
                          <MapPin className="h-3 w-3 text-[#8C7258]" aria-hidden="true" />
                        )}
                        {row.format}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-[#1F3D32]">
                      {formatCurrency(row.amount)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          isPaid
                            ? 'bg-[#3E7C61]/15 text-[#3E7C61]'
                            : 'bg-[#B87D4B]/15 text-[#B87D4B]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isPaid ? 'bg-[#3E7C61]' : 'bg-[#B87D4B]'
                          }`}
                          aria-hidden="true"
                        />
                        {row.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      {isPaid ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#3E7C61]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Settled
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleMarkPaid(row.id)}
                          className="rounded-full bg-[#1F3D32] px-3.5 py-1.5 text-xs font-medium text-[#FAF6F0] shadow-sm transition-all hover:bg-[#162C24] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] focus-visible:ring-offset-2"
                        >
                          Mark Paid
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default AdminHome;
