"use client";

import { useState, useMemo } from "react";

function getDays(startOffset: number) {
  const days: { label: string; day: number; month: string }[] = [];
  const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  for (let i = 0; i < 5; i++) {
    const d = new Date();
    d.setDate(d.getDate() + startOffset + i);
    days.push({
      label: names[d.getDay()],
      day: d.getDate(),
      month: d.toLocaleString("default", { month: "short" }),
    });
  }
  return days;
}

const timeSlots = [
  "08:00 am",
  "09:00 am",
  "10:00 am",
  "11:00 am",
  "12:00 pm",
  "01:00 pm",
  "02:00 pm",
  "03:00 pm",
  "04:00 pm",
  "05:00 pm",
];

const reasons = [
  { value: "back-pain", label: "Back Pain" },
  { value: "neck-pain", label: "Neck Pain" },
  { value: "headaches", label: "Headaches / Migraines" },
  { value: "sciatica", label: "Sciatica" },
  { value: "sports-injury", label: "Sports Injury" },
  { value: "posture", label: "Posture Issues" },
  { value: "prenatal", label: "Prenatal Care" },
  { value: "general-wellness", label: "General Wellness" },
  { value: "other", label: "Something Else" },
];

export default function BookingWidget() {
  const [weekOffset, setWeekOffset] = useState(0);
  const days = useMemo(() => getDays(weekOffset), [weekOffset]);
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="bg-gradient-to-br from-[#F0F4FF] to-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Thank You!</h3>
        <p className="text-gray-600">We&apos;ll confirm your appointment within 2 hours during business hours.</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-[#F0F4FF] to-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">
      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-5">
        Book an Appointment
      </h3>

      {/* Reason selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          What brings you in?
        </label>
        <select
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] transition-colors"
        >
          <option value="">Select a reason</option>
          {reasons.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      {/* Date picker */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-700">
            {weekOffset === 0 ? "Today" : `+${weekOffset} days`}
          </span>
          <div className="flex gap-1">
            {weekOffset > 0 && (
              <button
                onClick={() => {
                  setWeekOffset((w) => w - 5);
                  setSelectedDay(0);
                }}
                className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#F0F4FF] text-gray-500 transition-colors"
                aria-label="Previous week"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
              </button>
            )}
            <button
              onClick={() => {
                setWeekOffset((w) => w + 5);
                setSelectedDay(0);
              }}
              className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#F0F4FF] text-gray-500 transition-colors"
              aria-label="Next week"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        </div>

        <div className="flex gap-2">
          {days.map((d, i) => (
            <button
              key={i}
              onClick={() => setSelectedDay(i)}
              className={`flex-1 py-2.5 rounded-xl text-center transition-all duration-150 ${
                selectedDay === i
                  ? "gradient-primary text-white shadow-md shadow-[#4F46E5]/25"
                  : "bg-white text-gray-700 hover:bg-[#F0F4FF] border border-gray-200"
              }`}
            >
              <div className="text-[11px] font-medium leading-tight">
                {d.label}
              </div>
              <div className="text-base font-bold leading-tight mt-0.5">
                {d.day}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Time slots */}
      <div className="mb-6">
        <div className="grid grid-cols-4 gap-2">
          {timeSlots.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTime(t)}
              className={`py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-150 ${
                selectedTime === t
                  ? "gradient-primary text-white shadow-md shadow-[#4F46E5]/25"
                  : "bg-white text-gray-700 hover:bg-[#F0F4FF] border border-gray-200"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Form fields */}
      <div className="space-y-4 mb-6">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First name
            </label>
            <input
              type="text"
              placeholder="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last name
            </label>
            <input
              type="text"
              placeholder="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] transition-colors"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] transition-colors"
          />
        </div>
      </div>

      {/* Submit */}
      <button
        onClick={() => setSubmitted(true)}
        className="cta-btn w-full"
      >
        Book an Appointment
      </button>
      <p className="text-center text-xs text-gray-400 mt-3">
        Free consultation for new patients
      </p>
    </div>
  );
}
