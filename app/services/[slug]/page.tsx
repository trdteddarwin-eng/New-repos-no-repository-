import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { services } from "@/data/services";
import BookingWidget from "@/components/BookingWidget";
import FAQAccordion from "@/components/FAQAccordion";
import { FiCheckCircle, FiChevronRight, FiArrowRight } from "react-icons/fi";

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | AlignWell Chiropractic`,
    description: service.heroSubtitle,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Hero — full-width immersive */}
      <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#4F46E5] overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#7C3AED]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#4F46E5]/30 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white/50 mb-8">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <FiChevronRight size={14} />
            <Link
              href="/services"
              className="hover:text-white transition-colors"
            >
              Services
            </Link>
            <FiChevronRight size={14} />
            <span className="text-white font-medium">{service.title}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white text-sm font-medium px-4 py-2 rounded-full border border-white/10">
                  <service.icon size={16} />
                  {service.title}
                </div>
                <div className="inline-flex items-center gap-2 bg-green-500/20 backdrop-blur-sm text-green-300 text-sm font-medium px-4 py-2 rounded-full border border-green-500/20">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                  </span>
                  Same-Day Appointments
                </div>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                {service.title}
              </h1>
              <p className="text-lg text-white/70 max-w-lg leading-relaxed mb-8">
                {service.heroSubtitle}
              </p>
              <a
                href="tel:+15551234567"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-7 py-3.5 rounded-full hover:bg-white/20 transition-colors text-sm border border-white/20"
              >
                Call (555) 123-4567
              </a>
            </div>

            {/* Hero image */}
            <div className="relative hidden lg:block">
              <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden ring-1 ring-white/10 shadow-2xl">
                <Image
                  src={service.imagePath}
                  alt={service.title}
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#7C3AED]/30 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* About + Image (mobile) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Description — wider column */}
            <div className="lg:col-span-3">
              {/* Mobile image */}
              <div className="lg:hidden w-full aspect-[16/9] rounded-2xl overflow-hidden mb-8 bg-gradient-to-br from-[#4F46E5]/10 to-[#7C3AED]/10">
                <Image
                  src={service.imagePath}
                  alt={service.title}
                  width={800}
                  height={450}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-[#4F46E5] font-semibold text-sm mb-3 uppercase tracking-wider">
                About This Service
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
                What Is{" "}
                <span className="gradient-text">{service.title}</span>?
              </h2>
              <div className="space-y-5 text-gray-600 leading-relaxed text-[15px]">
                {service.detailedDescription.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Benefits sidebar */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-[#F0F4FF] to-white rounded-2xl p-6 sm:p-8 border border-gray-100 sticky top-28">
                <h3 className="text-lg font-bold text-gray-900 mb-5">
                  Key Benefits
                </h3>
                <div className="space-y-4">
                  {service.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center shrink-0 mt-0.5">
                        <FiCheckCircle className="text-white" size={14} />
                      </div>
                      <p className="text-gray-700 text-sm leading-relaxed">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect — numbered steps */}
      <section className="py-16 sm:py-20 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#4F46E5] font-semibold text-sm mb-3 uppercase tracking-wider">
              Your Visit
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What to <span className="gradient-text">Expect</span>
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Here&apos;s a step-by-step look at your {service.title.toLowerCase()} journey with us.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {service.whatToExpect.map((step, i) => (
                <div
                  key={i}
                  className="group flex items-start gap-5 bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 hover:border-[#4F46E5]/20 hover:shadow-lg hover:shadow-[#4F46E5]/5 transition-all duration-300"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl gradient-primary text-white text-sm sm:text-base font-bold flex items-center justify-center shrink-0 shadow-md shadow-[#4F46E5]/25">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <p className="text-gray-700 leading-relaxed pt-2 sm:pt-2.5 text-sm sm:text-base">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Book Appointment — inline widget */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div>
              <p className="text-[#4F46E5] font-semibold text-sm mb-3 uppercase tracking-wider">
                Ready to Start?
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-5">
                Book Your <span className="gradient-text">{service.title}</span> Appointment
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Schedule your visit in under a minute. Pick a time that works for
                you and we&apos;ll handle the rest. New patients always welcome.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <FiCheckCircle className="text-green-600" size={16} />
                  </div>
                  <span className="text-sm text-gray-700">Same-day appointments often available</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <FiCheckCircle className="text-green-600" size={16} />
                  </div>
                  <span className="text-sm text-gray-700">Free consultation for new patients</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <FiCheckCircle className="text-green-600" size={16} />
                  </div>
                  <span className="text-sm text-gray-700">Insurance accepted &mdash; we verify for you</span>
                </div>
              </div>
            </div>
            <BookingWidget />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-[#4F46E5] font-semibold text-sm mb-3 uppercase tracking-wider">
                FAQ
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Common <span className="gradient-text">Questions</span>
              </h2>
              <p className="text-gray-600">
                Have questions about {service.title.toLowerCase()}? Here are
                answers to the most common ones we hear from patients.
              </p>
            </div>

            <FAQAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#4F46E5] font-semibold text-sm mb-3 uppercase tracking-wider">
              Explore More
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Other Services You May <span className="gradient-text">Need</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group relative bg-gradient-to-br from-[#F0F4FF] to-white rounded-2xl p-6 sm:p-8 border border-gray-100 hover:border-[#4F46E5]/30 hover:shadow-xl hover:shadow-[#4F46E5]/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-5 shadow-md shadow-[#4F46E5]/25">
                  <s.icon className="text-white" size={22} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {s.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {s.shortDescription.slice(0, 100)}...
                </p>
                <div className="flex items-center gap-1 text-[#4F46E5] text-sm font-medium group-hover:gap-2 transition-all">
                  Learn More <FiArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
