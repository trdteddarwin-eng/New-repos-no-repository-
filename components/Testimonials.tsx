"use client";

import { motion } from "motion/react";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import { FiStar } from "react-icons/fi";

const testimonials = [
  {
    text: "After years of chronic back pain, AlignWell gave me my life back. I can run again without any discomfort. The team is truly incredible!",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
    name: "Sarah Mitchell",
    role: "Patient for 2 years",
  },
  {
    text: "My posture has improved dramatically since starting treatment. The personalized approach made all the difference in my recovery.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    name: "James Rodriguez",
    role: "Patient for 1 year",
  },
  {
    text: "The prenatal chiropractic care was amazing. My pregnancy was so much more comfortable. I recommend AlignWell to every expecting mom!",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
    name: "Emily Chen",
    role: "Prenatal Patient",
  },
  {
    text: "Went in for sciatica that had me barely walking. After just 4 sessions I was back to normal. Can't thank Dr. AlignWell enough.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
    name: "Michael Torres",
    role: "Sciatica Recovery",
  },
  {
    text: "Best chiropractor in Springfield. The office is clean, the staff is friendly, and the doctor really listens to your concerns.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face",
    name: "Lisa Patel",
    role: "Patient for 3 years",
  },
  {
    text: "I was skeptical about chiropractic care but after my first visit I was completely sold. Real results, no gimmicks. 10 out of 10.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face",
    name: "David Kim",
    role: "New Patient",
  },
  {
    text: "My chronic migraines have reduced from weekly to maybe once a month. The cervical adjustments changed everything for me.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face",
    name: "Rachel Foster",
    role: "Migraine Treatment",
  },
  {
    text: "As an athlete, staying in top form is critical. AlignWell's sports rehab got me back on the field faster than I expected.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
    name: "Marcus Johnson",
    role: "College Athlete",
  },
  {
    text: "The whole family goes here now. From my kids to my parents — everyone has seen real improvement in how they feel day to day.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=face",
    name: "Angela Rivera",
    role: "Family Wellness",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto"
        >
          <div className="inline-flex items-center gap-2 border border-gray-200 py-1.5 px-4 rounded-lg text-sm text-[#4F46E5] font-medium">
            Patient Reviews
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 mt-5 text-center">
            Rated 5.0 on <span className="gradient-text">Google</span>
          </h2>

          <div className="flex items-center gap-2 mt-4">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <FiStar key={i} className="text-[#FBBC04] fill-[#FBBC04]" size={20} />
              ))}
            </div>
            <span className="text-gray-900 font-bold">5.0</span>
            <span className="text-gray-500 text-sm">· 127 reviews</span>
          </div>

          <p className="text-center mt-3 text-gray-600">
            See what our patients have to say about their experience.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>

        {/* Google attribution */}
        <div className="text-center mt-8">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Read all reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
