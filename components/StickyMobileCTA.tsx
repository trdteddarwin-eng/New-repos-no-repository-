"use client";

import { FiPhone, FiCalendar } from "react-icons/fi";

export default function StickyMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="grid grid-cols-2 divide-x divide-gray-200">
        <a
          href="tel:+15551234567"
          className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-gray-700 active:bg-gray-50"
        >
          <FiPhone className="text-[#4F46E5]" size={18} />
          Call Now
        </a>
        <a
          href="/contact"
          className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-white gradient-primary active:opacity-90"
        >
          <FiCalendar size={18} />
          Book Now
        </a>
      </div>
    </div>
  );
}
