import React, { useState } from 'react';
import {
  LayoutDashboard,
  Inbox,
  Users,
  Calendar,
  Settings,
  ExternalLink,
  LogOut,
  Menu,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home & Analytics', icon: LayoutDashboard },
  { id: 'requests', label: 'Requests', icon: Inbox, badge: 3 },
  { id: 'clients', label: 'Clients', icon: Users },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'settings', label: 'Practice Settings', icon: Settings },
];

export default function AdminLayout({
  therapistName = 'Dr. Sarah Jenkins, LMFT',
  availabilityLabel = 'Accepting 2 new couples',
  onBackToSite,
  onLogout,
}) {
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeNav = NAV_ITEMS.find((item) => item.id === activeTab);

  const handleSelectTab = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <div
      className="relative flex min-h-screen w-full text-[#1C2622]"
      style={{
        backgroundColor: '#F7F3EE',
        backgroundImage: `
          radial-gradient(at 92% 6%, rgba(50, 91, 75, 0.08) 0px, transparent 42%),
          radial-gradient(at 8% 92%, rgba(201, 183, 156, 0.22) 0px, transparent 45%)
        `,
      }}
    >
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#152922]/40 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar (Deep Pine) */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col bg-[#1F3D32] text-[#F7F3EE] shadow-xl transition-transform duration-300 ease-out lg:static lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
          <div className="flex items-center gap-3">
            {/* Circular Sapling Badge (matching live site) */}
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#EFEAE2] shadow-sm">
              <svg
                viewBox="0 0 64 64"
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
                  d="M24.2 29.8C19.2 28.2 15.5 29 13.5 31.5C16.8 33.8 21.5 33.2 24.2 29.8Z"
                  fill="#1F3D32"
                />
                <path
                  d="M26.5 29.5C24.5 24.5 24.5 21 26.2 18.8C29 21.5 29.2 26 26.5 29.5Z"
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
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-wide text-[#F7F3EE]">
                Practice Portal
              </p>
              <p className="text-[11px] text-[#C9B79C]">Therapist Admin</p>
            </div>
          </div>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-1 text-[#F7F3EE]/70 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1.5 px-3 py-5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleSelectTab(item.id)}
                className={`group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#F7F3EE] text-[#1F3D32] shadow-sm'
                    : 'text-[#F7F3EE]/80 hover:bg-white/10 hover:text-[#F7F3EE]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 ${
                      isActive
                        ? 'text-[#1F3D32]'
                        : 'text-[#C9B79C] group-hover:text-[#F7F3EE]'
                    }`}
                  />
                  {item.label}
                </span>

                {item.badge && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      isActive
                        ? 'bg-[#1F3D32] text-[#F7F3EE]'
                        : 'bg-[#C9B79C] text-[#1C2622]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="space-y-1 border-t border-white/10 px-3 py-4">
          <button
            onClick={onBackToSite}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2 text-sm text-[#F7F3EE]/75 transition-colors hover:bg-white/10 hover:text-[#F7F3EE]"
          >
            <ExternalLink className="h-4 w-4 text-[#C9B79C]" />
            Back to Live Site
          </button>
          <button
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2 text-sm text-[#F7F3EE]/75 transition-colors hover:bg-white/10 hover:text-[#F7F3EE]"
          >
            <LogOut className="h-4 w-4 text-[#C9B79C]" />
            Log Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header Bar (Glassmorphic) */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#1F3D32]/10 bg-[#F7F3EE]/80 px-5 backdrop-blur-md lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg p-2 text-[#1F3D32] hover:bg-[#1F3D32]/10 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-base font-semibold text-[#1F3D32] sm:text-lg">
                {activeNav?.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Live Availability Pill */}
            <div className="hidden items-center gap-2 rounded-full border border-[#1F3D32]/15 bg-white/60 px-3 py-1.5 text-xs font-medium text-[#1F3D32] backdrop-blur-sm sm:flex">
              <span className="h-2 w-2 rounded-full bg-[#4E9A7A]" />
              {availabilityLabel}
            </div>

            {/* Therapist Avatar/Name */}
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1F3D32] text-xs font-semibold text-[#F7F3EE]">
                SJ
              </div>
              <span className="hidden text-sm font-medium text-[#1C2622] md:block">
                {therapistName}
              </span>
            </div>
          </div>
        </header>

        {/* Active Page Canvas */}
        <main className="flex-1 p-5 lg:p-8">
          <div className="mx-auto max-w-6xl rounded-2xl border border-[#1F3D32]/10 bg-white/60 p-6 shadow-sm backdrop-blur-sm">
            <p className="text-sm font-medium text-[#8C7258]">
              Active Section: <span className="text-[#1F3D32]">{activeNav?.label}</span>
            </p>
            <p className="mt-1 text-sm text-[#1C2622]/70">
              Page content will be mounted here step by step.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}