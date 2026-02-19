import Link from "next/link";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import BookingWidget from "@/components/BookingWidget";
import Testimonials from "@/components/Testimonials";
import { services, featuredSlugs } from "@/data/services";
import {
  FiAward,
  FiHeart,
  FiShield,
  FiCalendar,
  FiClock,
  FiPhone,
} from "react-icons/fi";

const highlights = [
  {
    icon: FiAward,
    title: "Expert Doctors",
    description:
      "Board-certified chiropractors with over 15 years of experience in spinal health and wellness.",
  },
  {
    icon: FiHeart,
    title: "Personalized Care",
    description:
      "Every treatment plan is customized to your unique needs, ensuring the best possible outcomes.",
  },
  {
    icon: FiShield,
    title: "Modern Techniques",
    description:
      "We use the latest evidence-based chiropractic methods and state-of-the-art equipment.",
  },
];

const featuredServices = services.filter((s) => featuredSlugs.includes(s.slug));


export default function Home() {
  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#4F46E5] font-semibold text-sm mb-3 uppercase tracking-wider">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Trusted Care for Your <span className="gradient-text">Whole Body</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We combine expertise, compassion, and cutting-edge techniques to deliver
              chiropractic care that makes a real difference in your life.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="text-center p-8 rounded-2xl bg-gradient-to-br from-[#F0F4FF] to-white border border-gray-100"
              >
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-5">
                  <item.icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 sm:py-20 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#4F46E5] font-semibold text-sm mb-3 uppercase tracking-wider">
              Our Services
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Chiropractic{" "}
              <span className="gradient-text">Solutions</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From spinal adjustments to full wellness programs, we offer a wide range
              of services to keep you moving at your best.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service) => (
              <ServiceCard
                key={service.slug}
                icon={service.icon}
                title={service.title}
                description={service.shortDescription}
                href={`/services/${service.slug}`}
              />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[#4F46E5] font-semibold hover:underline"
            >
              View All Services &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Patient Reviews — animated columns */}
      <Testimonials />

      {/* Book Online */}
      <section className="py-16 sm:py-20 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <p className="text-[#4F46E5] font-semibold text-sm mb-3 uppercase tracking-wider">
                Book Online
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-5">
                Schedule Your Visit in <span className="gradient-text">60 Seconds</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Skip the phone tag. Pick a time that works for you and we&apos;ll
                confirm your appointment instantly. New patients welcome.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <FiClock className="text-green-600" size={16} />
                  </div>
                  Same-day appointments often available
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <FiCalendar className="text-green-600" size={16} />
                  </div>
                  Easy online rescheduling &amp; cancellation
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <FiPhone className="text-green-600" size={16} />
                  </div>
                  Prefer to call? (555) 123-4567
                </div>
              </div>
            </div>

            {/* Booking widget */}
            <BookingWidget />
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 sm:py-20 gradient-primary relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute bottom-10 right-10 w-60 h-60 bg-white/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Start Your Wellness Journey?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Take the first step toward a healthier, pain-free life. Schedule your
            consultation today and discover the AlignWell difference.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-[#4F46E5] font-semibold px-8 py-4 rounded-full hover:bg-gray-100 transition-colors text-base shadow-xl"
          >
            <FiCalendar />
            Book Your Appointment
          </Link>
        </div>
      </section>
    </>
  );
}
