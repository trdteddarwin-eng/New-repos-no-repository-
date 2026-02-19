"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Thank You!</h3>
        <p className="text-gray-600">We&apos;ll call you back within 2 hours during business hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
          Your Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 outline-none transition-all text-gray-900"
          placeholder="John Doe"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          required
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 outline-none transition-all text-gray-900"
          placeholder="(555) 000-0000"
        />
      </div>
      <div>
        <label htmlFor="reason" className="block text-sm font-medium text-gray-700 mb-2">
          What brings you in?
        </label>
        <select
          id="reason"
          name="reason"
          required
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 outline-none transition-all text-gray-900 bg-white"
        >
          <option value="">Select a reason</option>
          <option value="back-pain">Back Pain</option>
          <option value="neck-pain">Neck Pain</option>
          <option value="headaches">Headaches / Migraines</option>
          <option value="sciatica">Sciatica</option>
          <option value="sports-injury">Sports Injury</option>
          <option value="posture">Posture Issues</option>
          <option value="prenatal">Prenatal Care</option>
          <option value="general-wellness">General Wellness</option>
          <option value="other">Something Else</option>
        </select>
      </div>
      <button
        type="submit"
        className="w-full gradient-primary text-white font-semibold py-4 rounded-xl hover:opacity-90 transition-opacity text-base shadow-lg shadow-[#4F46E5]/25"
      >
        Request a Callback
      </button>
      <p className="text-center text-xs text-gray-400">
        We&apos;ll call you back within 2 hours during business hours.
      </p>
    </form>
  );
}
