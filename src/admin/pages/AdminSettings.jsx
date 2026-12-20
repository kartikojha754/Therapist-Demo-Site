import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Save,
  Upload,
} from 'lucide-react';

const INITIAL_FAQS = [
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
];

const INPUT_CLASS =
  'w-full rounded-xl border border-[#C9B79C]/50 bg-white/80 px-3.5 py-2.5 text-sm text-[#1E2623] placeholder:text-[#8C7258]/70 focus:border-[#1F3D32] focus:outline-none focus:ring-2 focus:ring-[#1F3D32]/15 transition';

export function AdminSettings({
  initialAvailability = 'Accepting 2 new couples',
  initialProfileImage = '',
  onAvailabilityChange,
  onProfileImageChange,
}) {
  const [settings, setSettings] = useState({
    therapistName: 'Dr. Sarah Jenkins, LMFT',
    location: 'Austin, TX • Online across Texas',
    acceptingClients: true,
    availabilityBadge: initialAvailability,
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
  });

  const [profileImage, setProfileImage] = useState(initialProfileImage);
  const [offers, setOffers] = useState([]);
  const [faqs, setFaqs] = useState(INITIAL_FAQS);
  const [savedNotice, setSavedNotice] = useState(false);
  const fileInputRef = useRef(null);
  const savedTimerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(savedTimerRef.current);
  }, []);

  const updateField = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProfileImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setProfileImage('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleOfferChange = (id, field, value) => {
    setOffers((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };

  const handleAddOffer = () => {
    setOffers((prev) => [
      ...prev,
      {
        id: `offer-${Date.now()}`,
        title: '',
        priceOrDiscount: '',
        description: '',
        active: true,
      },
    ]);
  };

  const handleDeleteOffer = (id) => {
    setOffers((prev) => prev.filter((item) => item.id !== id));
  };

  const handleFaqChange = (id, field, value) => {
    setFaqs((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };

  const handleAddFaq = () => {
    setFaqs((prev) => [
      ...prev,
      {
        id: `faq-${Date.now()}`,
        question: '',
        answer: '',
      },
    ]);
  };

  const handleDeleteFaq = (id) => {
    setFaqs((prev) => prev.filter((item) => item.id !== id));
  };

  const handleMoveFaq = (index, direction) => {
    setFaqs((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  const handleSave = (event) => {
    event.preventDefault();

    const nextAvailability = settings.acceptingClients
      ? settings.availabilityBadge.trim() || 'Accepting new couples'
      : 'Waitlist Only';

    onAvailabilityChange?.(nextAvailability);
    onProfileImageChange?.(profileImage);

    // TODO: Connect to Express/MongoDB endpoint (PUT /api/settings)
    console.log('[AdminSettings Saved]', { settings, profileImage, offers, faqs });

    setSavedNotice(true);
    clearTimeout(savedTimerRef.current);
    savedTimerRef.current = setTimeout(() => setSavedNotice(false), 4000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header & Save Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#1F3D32]">
            Practice Settings
          </h1>
          <p className="mt-1 text-sm text-[#8C7258]">
            Manage your live website profile, availability badge, pricing, and FAQs
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {savedNotice && (
            <span
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#3E7C61]/25 bg-[#3E7C61]/15 px-3.5 py-1.5 text-xs font-semibold text-[#3E7C61]"
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Saved just now
            </span>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-[#1F3D32] px-5 py-2.5 text-sm font-semibold text-[#FAF6F0] shadow-[0_6px_18px_rgba(31,61,50,0.2)] transition-all hover:bg-[#162C24] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0]"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      {/* Section 1 — Identity & Availability */}
      <section className="rounded-3xl border border-white/80 bg-white/65 p-6 backdrop-blur-lg shadow-[0_6px_24px_rgba(31,61,50,0.05)] space-y-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C7258]">
            Section 1
          </p>
          <h2 className="mt-0.5 text-lg font-semibold text-[#1F3D32]">
            Identity &amp; Availability
          </h2>
        </div>

        {/* Profile Image Upload & Preview */}
        <div className="flex flex-col gap-4 rounded-2xl border border-white/80 bg-[#FAF6F0]/75 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Therapist profile preview"
                className="h-20 w-20 shrink-0 rounded-full object-cover object-top border-2 border-[#1F3D32]/15 shadow-sm"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-[#1F3D32]/15 bg-[#1F3D32] text-lg font-semibold text-[#FAF6F0] shadow-sm"
              >
                SJ
              </div>
            )}

            <div>
              <p className="text-sm font-semibold text-[#1F3D32]">
                Therapist Profile Photo
              </p>
              <p className="mt-0.5 text-xs text-[#5C6661]">
                Shown on your About section and Practice Portal header.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1F3D32]/20 bg-white/85 px-4 py-2 text-xs font-semibold text-[#1F3D32] shadow-sm transition-all hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32]"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Upload Photo</span>
            </button>

            {profileImage && (
              <button
                type="button"
                onClick={handleRemovePhoto}
                className="rounded-full border border-[#8C7258]/30 px-3.5 py-2 text-xs font-medium text-[#8C7258] transition-colors hover:bg-[#8C7258]/10 hover:text-[#1E2623] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C7258]"
              >
                Remove
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="settings-name"
              className="mb-1.5 block text-xs font-semibold text-[#1E2623]"
            >
              Therapist Name
            </label>
            <input
              id="settings-name"
              type="text"
              value={settings.therapistName}
              onChange={(e) => updateField('therapistName', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label
              htmlFor="settings-location"
              className="mb-1.5 block text-xs font-semibold text-[#1E2623]"
            >
              Location &amp; Service Area
            </label>
            <input
              id="settings-location"
              type="text"
              value={settings.location}
              onChange={(e) => updateField('location', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        {/* Accepting New Clients Toggle + Live Badge Text */}
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/80 bg-[#FAF6F0]/75 p-4 sm:grid-cols-12 sm:items-center">
          <div className="flex items-center justify-between gap-3 sm:col-span-5">
            <div>
              <p className="text-sm font-semibold text-[#1F3D32]">
                Accepting New Clients
              </p>
              <p className="text-xs text-[#5C6661]">
                {settings.acceptingClients
                  ? 'Live badge visible on site'
                  : 'Currently set to Waitlist Only'}
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={settings.acceptingClients}
              aria-label="Toggle accepting new clients"
              onClick={() =>
                updateField('acceptingClients', !settings.acceptingClients)
              }
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] ${
                settings.acceptingClients ? 'bg-[#1F3D32]' : 'bg-[#C9B79C]/70'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 rounded-full bg-[#FAF6F0] shadow-sm transition-transform ${
                  settings.acceptingClients ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="sm:col-span-7">
            <label
              htmlFor="settings-badge"
              className="mb-1.5 block text-xs font-semibold text-[#1E2623]"
            >
              Live Availability Badge Text
            </label>
            <input
              id="settings-badge"
              type="text"
              disabled={!settings.acceptingClients}
              value={settings.availabilityBadge}
              onChange={(e) => updateField('availabilityBadge', e.target.value)}
              placeholder="e.g., Accepting 2 new couples"
              className={`${INPUT_CLASS} disabled:opacity-55`}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="settings-bio"
            className="mb-1.5 block text-xs font-semibold text-[#1E2623]"
          >
            Bio / Intro Copy
          </label>
          <textarea
            id="settings-bio"
            rows={3}
            value={settings.bio}
            onChange={(e) => updateField('bio', e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </section>

      {/* Section 2 — Pricing & Offers */}
      <section className="rounded-3xl border border-white/80 bg-white/65 p-6 backdrop-blur-lg shadow-[0_6px_24px_rgba(31,61,50,0.05)] space-y-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C7258]">
            Section 2
          </p>
          <h2 className="mt-0.5 text-lg font-semibold text-[#1F3D32]">
            Pricing &amp; Offers
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* 50-min Couples Session */}
          <div className="rounded-2xl border border-white/80 bg-[#FAF6F0]/75 p-4 space-y-3.5">
            <p className="text-sm font-semibold text-[#1F3D32]">
              50-Min Couples Session
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="settings-price"
                  className="mb-1 block text-xs font-medium text-[#5C6661]"
                >
                  Rate
                </label>
                <input
                  id="settings-price"
                  type="text"
                  value={settings.sessionPrice}
                  onChange={(e) => updateField('sessionPrice', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label
                  htmlFor="settings-duration"
                  className="mb-1 block text-xs font-medium text-[#5C6661]"
                >
                  Duration
                </label>
                <input
                  id="settings-duration"
                  type="text"
                  value={settings.sessionDuration}
                  onChange={(e) =>
                    updateField('sessionDuration', e.target.value)
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="settings-session-desc"
                className="mb-1 block text-xs font-medium text-[#5C6661]"
              >
                Short Description
              </label>
              <textarea
                id="settings-session-desc"
                rows={2}
                value={settings.sessionDescription}
                onChange={(e) =>
                  updateField('sessionDescription', e.target.value)
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          {/* Free 15-min Phone Consult */}
          <div className="rounded-2xl border border-white/80 bg-[#FAF6F0]/75 p-4 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[#1F3D32]">
                Free 15-Min Phone Consult
              </p>
              <button
                type="button"
                role="switch"
                aria-checked={settings.consultEnabled}
                aria-label="Enable free phone consult"
                onClick={() =>
                  updateField('consultEnabled', !settings.consultEnabled)
                }
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] ${
                  settings.consultEnabled ? 'bg-[#1F3D32]' : 'bg-[#C9B79C]/70'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 rounded-full bg-[#FAF6F0] shadow-sm transition-transform ${
                    settings.consultEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div>
              <label
                htmlFor="settings-consult-duration"
                className="mb-1 block text-xs font-medium text-[#5C6661]"
              >
                Duration
              </label>
              <input
                id="settings-consult-duration"
                type="text"
                disabled={!settings.consultEnabled}
                value={settings.consultDuration}
                onChange={(e) => updateField('consultDuration', e.target.value)}
                className={`${INPUT_CLASS} disabled:opacity-55`}
              />
            </div>

            <div>
              <label
                htmlFor="settings-consult-desc"
                className="mb-1 block text-xs font-medium text-[#5C6661]"
              >
                Short Description
              </label>
              <textarea
                id="settings-consult-desc"
                rows={2}
                disabled={!settings.consultEnabled}
                value={settings.consultDescription}
                onChange={(e) =>
                  updateField('consultDescription', e.target.value)
                }
                className={`${INPUT_CLASS} disabled:opacity-55`}
              />
            </div>
          </div>
        </div>

        {/* Dynamic Additional Offers Manager */}
        <div className="border-t border-[#1F3D32]/10 pt-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-[#1F3D32]">
                Additional Offers &amp; Packages
              </p>
              <p className="text-xs text-[#5C6661]">
                Create optional bundles or sliding-scale notes displayed on your site
              </p>
            </div>
          </div>

          {offers.length > 0 && (
            <div className="space-y-3.5">
              {offers.map((offer, index) => (
              <div
                key={offer.id}
                className="rounded-2xl border border-[#1F3D32]/10 bg-white/75 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C7258]">
                    Offer {index + 1}
                  </span>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-[#5C6661]">
                        {offer.active ? 'Active' : 'Hidden'}
                      </span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={offer.active}
                        aria-label={`Toggle offer ${index + 1} visibility`}
                        onClick={() =>
                          handleOfferChange(offer.id, 'active', !offer.active)
                        }
                        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] ${
                          offer.active ? 'bg-[#1F3D32]' : 'bg-[#C9B79C]/70'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 rounded-full bg-[#FAF6F0] shadow-sm transition-transform ${
                            offer.active ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>

                    <button
                      type="button"
                      aria-label={`Delete offer ${index + 1}`}
                      onClick={() => handleDeleteOffer(offer.id)}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#8C7258] transition-colors hover:bg-[#B87D4B]/15 hover:text-[#B87D4B]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`${offer.id}-title`}
                      className="mb-1 block text-xs font-medium text-[#5C6661]"
                    >
                      Offer Title
                    </label>
                    <input
                      id={`${offer.id}-title`}
                      type="text"
                      value={offer.title}
                      onChange={(e) =>
                        handleOfferChange(offer.id, 'title', e.target.value)
                      }
                      placeholder="e.g., 4-Session Starter Bundle"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${offer.id}-price`}
                      className="mb-1 block text-xs font-medium text-[#5C6661]"
                    >
                      Price / Discount
                    </label>
                    <input
                      id={`${offer.id}-price`}
                      type="text"
                      value={offer.priceOrDiscount}
                      onChange={(e) =>
                        handleOfferChange(
                          offer.id,
                          'priceOrDiscount',
                          e.target.value,
                        )
                      }
                      placeholder="e.g., $680 or 10% off"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${offer.id}-desc`}
                    className="mb-1 block text-xs font-medium text-[#5C6661]"
                  >
                    Short Description
                  </label>
                  <textarea
                    id={`${offer.id}-desc`}
                    rows={2}
                    value={offer.description}
                    onChange={(e) =>
                      handleOfferChange(offer.id, 'description', e.target.value)
                    }
                    placeholder="Briefly describe who this offer is for..."
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            ))}
            </div>
          )}

          <div className="flex justify-start pt-1">
            <button
              type="button"
              onClick={handleAddOffer}
              className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#8C7258]/45 bg-[#FAF6F0]/60 px-4 py-2 text-xs font-semibold text-[#1F3D32] transition-colors hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Offer</span>
            </button>
          </div>
        </div>
      </section>

      {/* Section 3 — Contact & Hours */}
      <section className="rounded-3xl border border-white/80 bg-white/65 p-6 backdrop-blur-lg shadow-[0_6px_24px_rgba(31,61,50,0.05)] space-y-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C7258]">
            Section 3
          </p>
          <h2 className="mt-0.5 text-lg font-semibold text-[#1F3D32]">
            Contact &amp; Hours
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="settings-email"
              className="mb-1.5 block text-xs font-semibold text-[#1E2623]"
            >
              Public Email
            </label>
            <input
              id="settings-email"
              type="email"
              value={settings.email}
              onChange={(e) => updateField('email', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label
              htmlFor="settings-phone"
              className="mb-1.5 block text-xs font-semibold text-[#1E2623]"
            >
              Phone Number
            </label>
            <input
              id="settings-phone"
              type="tel"
              value={settings.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label
              htmlFor="settings-address"
              className="mb-1.5 block text-xs font-semibold text-[#1E2623]"
            >
              Office Address
            </label>
            <input
              id="settings-address"
              type="text"
              value={settings.officeAddress}
              onChange={(e) => updateField('officeAddress', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label
              htmlFor="settings-hours"
              className="mb-1.5 block text-xs font-semibold text-[#1E2623]"
            >
              Practice Hours
            </label>
            <input
              id="settings-hours"
              type="text"
              value={settings.practiceHours}
              onChange={(e) => updateField('practiceHours', e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </section>

      {/* Section 4 — FAQs Manager */}
      <section className="rounded-3xl border border-white/80 bg-white/65 p-6 backdrop-blur-lg shadow-[0_6px_24px_rgba(31,61,50,0.05)] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C7258]">
              Section 4
            </p>
            <h2 className="mt-0.5 text-lg font-semibold text-[#1F3D32]">
              FAQs Manager
            </h2>
          </div>

          <button
            type="button"
            onClick={handleAddFaq}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1F3D32]/20 bg-white/80 px-4 py-2 text-xs font-semibold text-[#1F3D32] transition-all hover:bg-white hover:shadow-sm active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add FAQ</span>
          </button>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              className="rounded-2xl border border-[#1F3D32]/10 bg-white/75 p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C7258]">
                  FAQ {index + 1}
                </span>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={index === 0}
                    aria-label={`Move FAQ ${index + 1} up`}
                    onClick={() => handleMoveFaq(index, -1)}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#5C6661] transition-colors hover:bg-[#1F3D32]/10 hover:text-[#1F3D32] disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={index === faqs.length - 1}
                    aria-label={`Move FAQ ${index + 1} down`}
                    onClick={() => handleMoveFaq(index, 1)}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#5C6661] transition-colors hover:bg-[#1F3D32]/10 hover:text-[#1F3D32] disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete FAQ ${index + 1}`}
                    onClick={() => handleDeleteFaq(faq.id)}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#8C7258] transition-colors hover:bg-[#B87D4B]/15 hover:text-[#B87D4B]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor={`${faq.id}-q`}
                  className="mb-1 block text-xs font-medium text-[#5C6661]"
                >
                  Question
                </label>
                <input
                  id={`${faq.id}-q`}
                  type="text"
                  value={faq.question}
                  onChange={(e) =>
                    handleFaqChange(faq.id, 'question', e.target.value)
                  }
                  placeholder="Enter a common client question..."
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor={`${faq.id}-a`}
                  className="mb-1 block text-xs font-medium text-[#5C6661]"
                >
                  Answer
                </label>
                <textarea
                  id={`${faq.id}-a`}
                  rows={2}
                  value={faq.answer}
                  onChange={(e) =>
                    handleFaqChange(faq.id, 'answer', e.target.value)
                  }
                  placeholder="Write a clear, calm answer..."
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-start pt-1">
          <button
            type="button"
            onClick={handleAddFaq}
            className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#8C7258]/45 bg-[#FAF6F0]/60 px-4 py-2 text-xs font-semibold text-[#1F3D32] transition-colors hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>+ Add FAQ</span>
          </button>
        </div>
      </section>
    </form>
  );
}

export default AdminSettings;
