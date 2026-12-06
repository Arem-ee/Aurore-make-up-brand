import React, { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import {
  ATELIER_IMAGE,
  ATELIER_STUDIOS,
  CONSULTATION_SERVICES,
} from '../data/brandData';

interface BookingReceipt {
  reference: string;
  serviceTitle: string;
  duration: string;
  priceLabel: string;
  studioCity: string;
  studioAddress: string;
  dateLabel: string;
  timeLabel: string;
  clientName: string;
  clientEmail: string;
}

const TIME_SLOTS = ['10:00', '11:30', '14:00', '16:00', '17:30'];

export const ConsultationBooking: React.FC = () => {
  const upcomingDays = useMemo(() => {
    const days: { id: string; weekday: string; dayNum: string; full: string }[] =
      [];
    const base = new Date();
    for (let i = 1; i <= 5; i += 1) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      days.push({
        id: d.toISOString().slice(0, 10),
        weekday: d.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: d.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        }),
        full: d.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
        }),
      });
    }
    return days;
  }, []);

  const [selectedServiceId, setSelectedServiceId] = useState(
    CONSULTATION_SERVICES[0].id
  );
  const [selectedStudioId, setSelectedStudioId] = useState(
    ATELIER_STUDIOS[0].id
  );
  const [selectedDateId, setSelectedDateId] = useState(upcomingDays[0].id);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[1]);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [imageError, setImageError] = useState(false);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const activeService =
    CONSULTATION_SERVICES.find((s) => s.id === selectedServiceId) ||
    CONSULTATION_SERVICES[0];
  const activeStudio =
    ATELIER_STUDIOS.find((st) => st.id === selectedStudioId) ||
    ATELIER_STUDIOS[0];
  const activeDate =
    upcomingDays.find((d) => d.id === selectedDateId) || upcomingDays[0];

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim()) return;

    const refCode = `AUR-${Math.floor(1000 + Math.random() * 9000)}`;
    setReceipt({
      reference: refCode,
      serviceTitle: activeService.title,
      duration: activeService.duration,
      priceLabel: activeService.priceLabel,
      studioCity: activeStudio.city,
      studioAddress: activeStudio.address,
      dateLabel: activeDate.full,
      timeLabel: selectedTime,
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim(),
    });
  };

  return (
    <section
      id="consultations"
      aria-labelledby="consultations-heading"
      className="py-20 md:py-28 px-6 md:px-10 max-w-[1440px] mx-auto border-t border-[#E6E1D9]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Visual Atelier Anchor */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:flex-1 overflow-hidden bg-[#EFECE6]">
            {!imageError ? (
              <img
                src={ATELIER_IMAGE}
                alt="AURORE botanical serum, brushed brass lipstick, and ceramic compact on travertine stone"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#F1EDE6] to-[#DFD7CA]" />
            )}
          </div>

          <div className="flex items-center justify-between text-[12px] tracking-[0.08em] text-[#6E6861] pt-1">
            <span>Paris · New York · Virtual</span>
            <span className="tabular-nums">By Appointment</span>
          </div>
        </div>

        {/* Right Interactive Booking Module */}
        <div className="lg:col-span-7 bg-white border border-[#E6E1D9] p-7 md:p-10 flex flex-col justify-between">
          {receipt ? (
            <div className="py-6 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <h2
                    id="consultations-heading"
                    className="font-display text-3xl md:text-4xl font-light text-[#161412]"
                  >
                    {receipt.serviceTitle}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 text-[13px] text-[#161412] tabular-nums shrink-0">
                    <Check className="w-4 h-4 text-[#161412]" />
                    <span>{receipt.reference}</span>
                  </span>
                </div>

                <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8 pt-6 border-t border-[#E6E1D9] text-[14px]">
                  <div>
                    <dt className="text-[12px] text-[#756E66]">Date &amp; Time</dt>
                    <dd className="mt-1 text-[#161412] tabular-nums">
                      {receipt.dateLabel} · {receipt.timeLabel}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[12px] text-[#756E66]">Atelier</dt>
                    <dd className="mt-1 text-[#161412]">
                      {receipt.studioCity} · {receipt.studioAddress}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[12px] text-[#756E66]">Guest</dt>
                    <dd className="mt-1 text-[#161412]">
                      {receipt.clientName} · {receipt.clientEmail}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[12px] text-[#756E66]">Session</dt>
                    <dd className="mt-1 text-[#161412] tabular-nums">
                      {receipt.duration} · {receipt.priceLabel}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-10 pt-6 border-t border-[#E6E1D9] flex items-center justify-between gap-4">
                <span className="text-[12px] text-[#6E6861]">
                  Invitation sent to {receipt.clientEmail}
                </span>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="px-5 py-2.5 border border-[#161412] text-[12px] tracking-[0.08em] text-[#161412] hover:bg-[#161412] hover:text-[#FAF8F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Modify
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConfirm} className="space-y-8">
              <div className="pb-5 border-b border-[#E6E1D9]">
                <h2
                  id="consultations-heading"
                  className="font-display text-3xl md:text-4xl font-light text-[#161412]"
                >
                  Private Consultations
                </h2>
              </div>

              {/* 1. Service Selection */}
              <div className="divide-y divide-[#E6E1D9] border-y border-[#E6E1D9]">
                {CONSULTATION_SERVICES.map((svc) => {
                  const isSelected = svc.id === selectedServiceId;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setSelectedServiceId(svc.id)}
                      className={`w-full py-3.5 px-3 text-left flex items-center justify-between gap-4 transition-colors duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-[#FAF8F5]'
                          : 'bg-white hover:bg-[#FAF8F5]/60'
                      }`}
                    >
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span className="text-[12px] text-[#756E66] tabular-nums shrink-0">
                          {svc.number}
                        </span>
                        <span
                          className={`text-[15px] truncate ${
                            isSelected
                              ? 'text-[#161412] font-medium'
                              : 'text-[#4A453F]'
                          }`}
                        >
                          {svc.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-[13px] text-[#6E6861] tabular-nums shrink-0">
                        <span>{svc.duration}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#161412] font-medium min-w-[82px] text-right">
                          {svc.priceLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* 2. Studio & Schedule */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Studio */}
                <div className="flex items-center gap-2">
                  {ATELIER_STUDIOS.map((studio) => {
                    const active = studio.id === selectedStudioId;
                    return (
                      <button
                        key={studio.id}
                        type="button"
                        onClick={() => setSelectedStudioId(studio.id)}
                        className={`flex-1 py-2.5 px-3 text-[12px] tracking-[0.04em] border transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'border-[#161412] bg-[#161412] text-[#FAF8F5]'
                            : 'border-[#E6E1D9] text-[#5C554E] hover:border-[#161412]/50'
                        }`}
                      >
                        {studio.city}
                      </button>
                    );
                  })}
                </div>

                {/* Time Slots */}
                <div className="flex flex-wrap items-center gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const active = slot === selectedTime;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`py-2.5 px-3 text-[12px] tabular-nums border transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'border-[#161412] bg-[#161412] text-[#FAF8F5]'
                            : 'border-[#E6E1D9] text-[#5C554E] hover:border-[#161412]/50'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date Row */}
              <div className="grid grid-cols-5 gap-2">
                {upcomingDays.map((day) => {
                  const active = day.id === selectedDateId;
                  return (
                    <button
                      key={day.id}
                      type="button"
                      onClick={() => setSelectedDateId(day.id)}
                      className={`py-2.5 px-2 text-center border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#161412] bg-[#161412] text-[#FAF8F5]'
                          : 'border-[#E6E1D9] text-[#5C554E] hover:border-[#161412]/50'
                      }`}
                    >
                      <span className="block text-[11px] opacity-75">
                        {day.weekday}
                      </span>
                      <span className="block text-[12px] mt-0.5 tabular-nums whitespace-nowrap">
                        {day.dayNum}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 3. Guest Details & Submit */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <label htmlFor="consult-name" className="sr-only">
                    Full Name
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E6E1D9] text-[13px] text-[#161412] placeholder:text-[#8D857D] focus:outline-none focus:border-[#161412]"
                  />
                </div>
                <div>
                  <label htmlFor="consult-email" className="sr-only">
                    Email Address
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    required
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E6E1D9] text-[13px] text-[#161412] placeholder:text-[#8D857D] focus:outline-none focus:border-[#161412]"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <span className="text-[12px] text-[#6E6861] tabular-nums">
                  {activeStudio.address} · {activeService.priceLabel}
                </span>
                <button
                  type="submit"
                  className="px-7 py-3.5 bg-[#161412] text-[#FAF8F5] text-[12px] tracking-[0.08em] hover:bg-[#2B2622] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Reserve Consultation
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
