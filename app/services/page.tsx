import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";
import { FiCalendar } from "react-icons/fi";

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 bg-gradient-to-br from-white via-[#F0F4FF] to-[#EDE9FE] overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-[#4F46E5]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-[#7C3AED]/10 rounded-full blur-2xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#4F46E5]/10 text-[#4F46E5] text-sm font-medium px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-[#4F46E5] rounded-full" />
            Our Services
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 max-w-2xl">
            Comprehensive <span className="gradient-text">Chiropractic Care</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
            From spinal adjustments to wellness programs, we offer a full range of
            chiropractic services tailored to your unique needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                icon={service.icon}
                title={service.title}
                description={service.shortDescription}
                href={`/services/${service.slug}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 sm:py-20 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#4F46E5] font-semibold text-sm mb-3 uppercase tracking-wider">
              How It Works
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Your Path to <span className="gradient-text">Better Health</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Consultation",
                description:
                  "We start with a thorough evaluation of your health history, concerns, and goals to understand your unique situation.",
              },
              {
                step: "02",
                title: "Custom Treatment Plan",
                description:
                  "Based on our findings, we create a personalized treatment plan with clear milestones and expected outcomes.",
              },
              {
                step: "03",
                title: "Ongoing Care",
                description:
                  "Regular adjustments, progress tracking, and plan refinements ensure you continue improving and staying healthy.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center p-8">
                <div className="w-16 h-16 rounded-full gradient-primary text-white text-xl font-bold flex items-center justify-center mx-auto mb-5">
                  {item.step}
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

      {/* CTA */}
      <section className="py-16 sm:py-20 gradient-primary relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute bottom-10 right-10 w-60 h-60 bg-white/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
            Not Sure Which Service Is Right for You?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Schedule a free consultation and we&apos;ll help you find the perfect
            treatment plan for your needs.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-[#4F46E5] font-semibold px-8 py-4 rounded-full hover:bg-gray-100 transition-colors shadow-xl"
          >
            <FiCalendar />
            Book a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
