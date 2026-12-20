import { useEffect, useRef, useState } from 'react';
import {
  LayoutDashboard,
  Inbox,
  Users,
  Calendar,
  Settings,
  ExternalLink,
  LogOut,
} from 'lucide-react';
import { AdminHome } from './pages/AdminHome';
import { AdminRequests } from './pages/AdminRequests';
import { AdminClients } from './pages/AdminClients';
import { AdminSettings } from './pages/AdminSettings';

const CENTER_TABS = [
  { id: 'home', label: 'Home', fullTitle: 'Home & Analytics', icon: LayoutDashboard },
  { id: 'requests', label: 'Requests', fullTitle: 'Client Requests', icon: Inbox },
  { id: 'clients', label: 'Clients', fullTitle: 'Active Clients', icon: Users },
  { id: 'calendar', label: 'Calendar', fullTitle: 'Weekly Calendar', icon: Calendar },
];

const TAB_TITLES = {
  home: 'Home & Analytics',
  requests: 'Client Requests',
  clients: 'Active Clients',
  calendar: 'Weekly Calendar',
  settings: 'Practice Settings',
};

export function AdminLayout({
  therapistName = 'Dr. Sarah Jenkins',
  availabilityLabel = 'Accepting 2 new couples',
  onBackToSite,
  onLogout,
  children,
}) {
  const [activeTab, setActiveTab] = useState('home');
  const [pendingRequestCount, setPendingRequestCount] = useState(3);
  const [liveAvailability, setLiveAvailability] = useState(availabilityLabel);
  const [profileImage, setProfileImage] = useState('');
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const menuContainerRef = useRef(null);

  useEffect(() => {
    if (!accountMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setAccountMenuOpen(false);
      }
    };

    const handleClickOutside = (event) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(event.target)) {
        setAccountMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [accountMenuOpen]);

  const activeTitle = TAB_TITLES[activeTab] || 'Practice Portal';

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#FAF6F0] text-[#1E2623]">
      {/* Soft Radial Ambient Blobs (Top-Left Sage, Top-Right Peach/Sand, Bottom-Center Moss) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 12% 10%, rgba(182, 204, 188, 0.28) 0%, transparent 46%),
            radial-gradient(circle at 88% 12%, rgba(235, 214, 188, 0.32) 0%, transparent 46%),
            radial-gradient(circle at 50% 92%, rgba(206, 220, 210, 0.22) 0%, transparent 50%)
          `,
        }}
      />

      {/* Centered Full-Width Layout Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-4 sm:px-6 lg:px-8">
        {/* 3-Zone Floating Glassmorphic Topbar */}
        <header className="sticky top-4 z-30 mb-8 space-y-3">
          <div className="relative z-40 flex items-center justify-between gap-3">
          {/* Left Zone — Brand & Therapist Identity */}
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 rounded-full bg-white/55 py-1.5 pl-1.5 pr-4 text-left backdrop-blur-xl border border-white/80 shadow-[0_8px_32px_rgba(31,61,50,0.06)] transition-all hover:bg-white/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#1F3D32]/15 bg-[#EFEAE2] shadow-sm">
              <svg
                viewBox="8 2 48 54"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                aria-hidden="true"
              >
                <path
                  d="M11 49.5C15 47.5 18 45.5 21 43.2C24 41 27.5 39 32 39C36.5 39 40 41 43 43.2C46 45.5 49 47.5 53 49.5C51 52.5 44 54 32 54C20 54 13 52.5 11 49.5Z"
                  fill="#8C7258"
                />
                <path
                  d="M31.5 40.5C32 34 31.8 25 28.5 17C27.2 13.8 25.5 11.5 24 10"
                  stroke="#1F3D32"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <path
                  d="M31.2 33.5C27.5 31.5 25 28.5 23.5 24.5"
                  stroke="#1F3D32"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M31.6 34.5C35.2 32.5 38 30 39.5 26"
                  stroke="#1F3D32"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M29.8 23.5C31.5 20.5 32.2 17.5 32.5 14"
                  stroke="#1F3D32"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <path
                  d="M24.2 29.8C19.2 28.2 15.5 29 13.5 31.5C16.8 33.8 21.5 33.2 24.2 29.8Z"
                  fill="#1F3D32"
                />
                <path
                  d="M26.5 29.5C24.5 24.5 24.5 21 26.2 18.8C29 21.5 29.2 26 26.5 29.5Z"
                  fill="#1F3D32"
                />
                <path
                  d="M23.5 24.5C20.5 21.8 18.8 19.2 18.5 16.8C21.5 18 23.8 20.8 23.5 24.5Z"
                  fill="#1F3D32"
                />
                <path
                  d="M24 10C22.2 8 21.8 6 22.8 4.5C25.2 5.8 25.8 8.2 24 10Z"
                  fill="#1F3D32"
                />
                <path
                  d="M32.5 14C31.5 11.5 31.5 9.2 32.8 7.8C34.8 9.2 35 12 32.5 14Z"
                  fill="#1F3D32"
                />
                <path
                  d="M30.4 20.5C33.8 18.2 36.8 17.8 39 18.5C37.2 21.5 33.8 22.5 30.4 20.5Z"
                  fill="#1F3D32"
                />
                <path
                  d="M35.5 32C39.8 31 43.2 31.8 45.2 33.8C42 35.8 38 35.2 35.5 32Z"
                  fill="#1F3D32"
                />
              </svg>
            </span>

            <span className="leading-tight">
              <span className="block text-sm font-bold text-[#1F3D32]">
                {therapistName}
              </span>
              <span className="hidden text-[11px] font-medium text-[#8C7258] sm:block">
                LMFT &bull; Practice Portal
              </span>
            </span>
          </button>

          {/* Center Zone — Floating Glass Pill Navigation (Tablet / Desktop) */}
          <nav
            aria-label="Workspace sections"
            className="hidden md:flex items-center gap-1 rounded-full bg-white/55 p-1.5 backdrop-blur-xl border border-white/80 shadow-[0_8px_32px_rgba(31,61,50,0.06)]"
          >
            {CENTER_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              const badgeCount = tab.id === 'requests' ? pendingRequestCount : 0;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] ${
                    isActive
                      ? 'bg-[#1F3D32] text-[#FAF6F0] shadow-sm'
                      : 'text-[#4A5550] hover:bg-white/50 hover:text-[#1F3D32]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                  {badgeCount > 0 && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none ${
                        isActive
                          ? 'bg-[#C9B79C] text-[#1C2622]'
                          : 'bg-[#1F3D32]/10 text-[#1F3D32]'
                      }`}
                    >
                      {badgeCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Zone — Utility & Account Cluster */}
          <div className="flex items-center gap-2">
            {/* Settings Circle Button */}
            <button
              type="button"
              title="Practice Settings"
              aria-label="Practice Settings"
              aria-current={activeTab === 'settings' ? 'page' : undefined}
              onClick={() => setActiveTab('settings')}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-xl border shadow-[0_8px_32px_rgba(31,61,50,0.06)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] ${
                activeTab === 'settings'
                  ? 'border-[#1F3D32] bg-[#1F3D32] text-[#FAF6F0]'
                  : 'border-white/80 bg-white/55 text-[#1F3D32] hover:bg-white/80'
              }`}
            >
              <Settings className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* View Live Site Circle Button */}
            <button
              type="button"
              title="View Live Site"
              aria-label="View Live Site"
              onClick={onBackToSite}
              className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/55 text-[#1F3D32] backdrop-blur-xl shadow-[0_8px_32px_rgba(31,61,50,0.06)] transition-all duration-200 hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Avatar / Account Menu */}
            <div ref={menuContainerRef} className="relative z-50">
              <button
                type="button"
                aria-expanded={accountMenuOpen}
                aria-haspopup="menu"
                aria-label="Therapist account menu"
                onClick={() => setAccountMenuOpen((prev) => !prev)}
                className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/80 bg-[#1F3D32] text-xs font-semibold text-[#FAF6F0] shadow-[0_8px_24px_rgba(31,61,50,0.18)] transition-all hover:bg-[#162C24] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0]"
              >
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt={therapistName}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  'SJ'
                )}
              </button>

              {accountMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 z-50 mt-2.5 w-60 rounded-2xl border border-white/90 bg-white/85 p-2 backdrop-blur-2xl shadow-[0_20px_50px_rgba(31,61,50,0.14)]"
                >
                  <div className="rounded-xl bg-[#FAF6F0]/80 px-3 py-2.5 mb-1.5 border border-[#C9B79C]/30">
                    <p className="text-xs font-semibold text-[#1F3D32]">{therapistName}</p>
                    <div className="mt-1 flex items-center gap-1.5 text-[11.5px] font-medium text-[#3E7C61]">
                      <span className="h-2 w-2 rounded-full bg-[#3E7C61]" aria-hidden="true" />
                      <span>{liveAvailability}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setActiveTab('settings');
                      setAccountMenuOpen(false);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-[#1E2623] transition-colors hover:bg-[#1F3D32]/10"
                  >
                    <Settings className="h-4 w-4 text-[#8C7258]" aria-hidden="true" />
                    <span>Practice Settings</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setAccountMenuOpen(false);
                      onBackToSite?.();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-[#1E2623] transition-colors hover:bg-[#1F3D32]/10"
                  >
                    <ExternalLink className="h-4 w-4 text-[#8C7258]" aria-hidden="true" />
                    <span>View Live Site</span>
                  </button>

                  <div className="my-1 border-t border-[#1F3D32]/10" />

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setAccountMenuOpen(false);
                      onLogout?.();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-[#1E2623] transition-colors hover:bg-[#1F3D32]/10"
                  >
                    <LogOut className="h-4 w-4 text-[#8C7258]" aria-hidden="true" />
                    <span>Log Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
          </div>

          {/* Mobile Scrollable Glass Pill Row Directly Below Header (< md) */}
          <nav
            aria-label="Mobile workspace sections"
            className="relative z-10 flex md:hidden items-center gap-1 overflow-x-auto rounded-full bg-white/55 p-1.5 backdrop-blur-xl border border-white/80 shadow-[0_8px_32px_rgba(31,61,50,0.06)]"
          >
            {CENTER_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              const badgeCount = tab.id === 'requests' ? pendingRequestCount : 0;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#1F3D32] text-[#FAF6F0] shadow-sm'
                      : 'text-[#4A5550] hover:bg-white/50 hover:text-[#1F3D32]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                  {badgeCount > 0 && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none ${
                        isActive
                          ? 'bg-[#C9B79C] text-[#1C2622]'
                          : 'bg-[#1F3D32]/10 text-[#1F3D32]'
                      }`}
                    >
                      {badgeCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </header>

        {/* Active Workspace Content */}
        <main>
          {children ? (
            children
          ) : activeTab === 'home' ? (
            <AdminHome />
          ) : activeTab === 'requests' ? (
            <AdminRequests onPendingCountChange={setPendingRequestCount} />
          ) : activeTab === 'clients' ? (
            <AdminClients />
          ) : activeTab === 'settings' ? (
            <AdminSettings
              initialAvailability={liveAvailability}
              initialProfileImage={profileImage}
              onAvailabilityChange={setLiveAvailability}
              onProfileImageChange={setProfileImage}
            />
          ) : (
            <section className="rounded-3xl border border-white/80 bg-white/65 p-6 sm:p-8 backdrop-blur-lg shadow-[0_6px_24px_rgba(31,61,50,0.05)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C7258]">
                Active Workspace Tab
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F3D32]">
                {activeTitle}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5C6661]">
                The <strong className="font-semibold text-[#1E2623]">{activeTitle}</strong>{' '}
                workspace module will be mounted here next.
              </p>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
