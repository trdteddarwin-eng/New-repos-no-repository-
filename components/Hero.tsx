import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
      {/* Background gradient - purple from top-left corner */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#E8E0F0] via-[#F0ECFF] to-white" />
      {/* Extra purple wash in top-left */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#C4B5FD]/30 rounded-full blur-[120px] -translate-x-1/3 -translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="relative z-10">
            {/* Urgency badge */}
            <div className="inline-flex items-center gap-3 bg-white border border-gray-200 text-sm px-5 py-2.5 rounded-full mb-8 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="text-gray-800 font-medium">
                Same-Day Appointments Available
              </span>
            </div>

            <h1 className="text-3xl sm:text-[2.75rem] md:text-5xl lg:text-[3.5rem] font-bold leading-[1.15] text-gray-900 mb-6">
              Your Health
              <br />
              Comes First,
              <br />
              Every Time to us.
            </h1>

            <p className="text-base text-gray-500 leading-relaxed mb-8 max-w-md">
              Welcome to AlignWell Chiropractic, where we are
              dedicated to revolutionizing the way you healthcare.
            </p>

            <Link href="/contact" className="cta-btn">
              Schedule an Appointment
            </Link>
          </div>

          {/* Right - Doctor Image with decorative elements */}
          <div className="relative hidden lg:flex justify-center items-end min-h-[600px]">
            {/* Concentric circle rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[45%] w-[520px] h-[520px] rounded-full border-[2px] border-[#C4B5FD]/40" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[45%] w-[420px] h-[420px] rounded-full border-[2px] border-[#C4B5FD]/30" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[45%] w-[320px] h-[320px] rounded-full bg-[#EDE9FE]/50" />

            {/* Doctor image placeholder */}
            <div className="relative z-10 w-[360px] h-[500px] flex items-end justify-center">
              <div className="w-full h-full rounded-t-[180px] bg-gradient-to-b from-[#DDD6FE]/60 to-transparent flex items-end justify-center overflow-hidden">
                {/* Silhouette placeholder */}
                <svg
                  width="280"
                  height="440"
                  viewBox="0 0 280 440"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Head */}
                  <circle cx="140" cy="68" r="42" fill="#A78BFA" opacity="0.6" />
                  {/* Hijab/hair shape */}
                  <path
                    d="M90 55 Q90 20 140 18 Q190 20 190 55 Q192 80 185 100 L95 100 Q88 80 90 55Z"
                    fill="#8B7355"
                    opacity="0.5"
                  />
                  {/* Face */}
                  <ellipse cx="140" cy="72" rx="30" ry="32" fill="#D4A882" opacity="0.6" />
                  {/* White coat body */}
                  <path
                    d="M85 120 Q85 100 140 98 Q195 100 195 120 L210 440 L70 440 Z"
                    fill="white"
                    stroke="#E5E7EB"
                    strokeWidth="1"
                  />
                  {/* Coat lapels */}
                  <path d="M120 100 L135 180 L140 100" fill="#F3F4F6" />
                  <path d="M160 100 L145 180 L140 100" fill="#F3F4F6" />
                  {/* Crossed arms */}
                  <path
                    d="M90 200 Q100 180 140 195 Q180 180 190 200 Q185 230 140 225 Q95 230 90 200Z"
                    fill="white"
                    stroke="#E5E7EB"
                    strokeWidth="1"
                  />
                  {/* Hands */}
                  <ellipse cx="100" cy="205" rx="18" ry="12" fill="#D4A882" opacity="0.6" />
                  <ellipse cx="180" cy="205" rx="18" ry="12" fill="#D4A882" opacity="0.6" />
                  {/* Stethoscope */}
                  <path
                    d="M135 105 Q110 140 120 170"
                    stroke="#6B7280"
                    strokeWidth="3"
                    fill="none"
                    opacity="0.5"
                  />
                  <circle cx="120" cy="175" r="6" fill="#6B7280" opacity="0.5" />
                </svg>
              </div>
            </div>

            {/* Floating medical icons */}
            {/* Top-left: heartbeat */}
            <div className="absolute top-[15%] left-[12%] w-14 h-14 rounded-full bg-[#EDE9FE] border border-[#DDD6FE] flex items-center justify-center shadow-sm animate-float">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </div>

            {/* Top-right: first aid kit */}
            <div className="absolute top-[10%] right-[5%] w-14 h-14 rounded-full bg-[#EDE9FE] border border-[#DDD6FE] flex items-center justify-center shadow-sm animate-float-delayed">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="7" width="18" height="14" rx="2" />
                <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" />
                <path d="M12 11v6M9 14h6" />
              </svg>
            </div>

            {/* Middle-left: plus cross */}
            <div className="absolute top-[45%] left-[2%] w-14 h-14 rounded-full bg-[#EDE9FE] border border-[#DDD6FE] flex items-center justify-center shadow-sm animate-float">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </div>

            {/* Right: DNA helix */}
            <div className="absolute top-[40%] right-[0%] w-14 h-14 rounded-full bg-[#EDE9FE] border border-[#DDD6FE] flex items-center justify-center shadow-sm animate-float-delayed">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round">
                <path d="M8 3c0 4 8 4 8 8s-8 4-8 8" />
                <path d="M16 3c0 4-8 4-8 8s8 4 8 8" />
                <path d="M7 7h10M7 17h10M9 12h6" />
              </svg>
            </div>

            {/* Bottom-right: heart pulse */}
            <div className="absolute bottom-[15%] right-[3%] w-14 h-14 rounded-full bg-[#EDE9FE] border border-[#DDD6FE] flex items-center justify-center shadow-sm animate-float">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19.5 12.572l-7.5 7.428-7.5-7.428A5 5 0 1112 6.006a5 5 0 017.5 6.572z" />
                <path d="M8 12h2l1-3 2 6 1-3h2" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom curved white edge */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 40 Q720 100 1440 40 L1440 80 L0 80 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
