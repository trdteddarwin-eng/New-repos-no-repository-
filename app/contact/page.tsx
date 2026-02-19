import { FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";
import ContactForm from "@/components/ContactForm";
import BookingWidget from "@/components/BookingWidget";

const contactInfo = [
  {
    icon: FiMapPin,
    label: "Visit Us",
    value: "123 Wellness Ave, Suite 200",
    sub: "Springfield, IL 62704",
  },
  {
    icon: FiPhone,
    label: "Call Us",
    value: "(555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: FiMail,
    label: "Email Us",
    value: "info@alignwell.com",
    href: "mailto:info@alignwell.com",
  },
];

const hours = [
  { day: "Monday - Friday", time: "8:00 AM - 6:00 PM" },
  { day: "Saturday", time: "9:00 AM - 2:00 PM" },
  { day: "Sunday", time: "Closed" },
];

export default function Contact() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 bg-gradient-to-br from-white via-[#F0F4FF] to-[#EDE9FE] overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-[#4F46E5]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-[#7C3AED]/10 rounded-full blur-2xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left — text */}
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="inline-flex items-center gap-2 bg-[#4F46E5]/10 text-[#4F46E5] text-sm font-medium px-4 py-2 rounded-full">
                  <span className="w-2 h-2 bg-[#4F46E5] rounded-full" />
                  Contact Us
                </div>
                <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-sm font-medium px-4 py-2 rounded-full border border-green-200">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </span>
                  Responding within 2 hours
                </div>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 max-w-2xl">
                Get in <span className="gradient-text">Touch</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
                Have questions or ready to schedule your appointment? We&apos;d love to
                hear from you. Fill out the quick form and we&apos;ll call you back.
              </p>
            </div>

            {/* Right — glow card */}
            <div className="hidden lg:block h-[340px]">
              <div className="glow-outer">
                <div className="glow-dot" />
                <div className="glow-card">
                  <div className="glow-ray" />
                  <span className="glow-text">Let&apos;s Talk</span>
                  <a
                    href="tel:+15551234567"
                    className="mt-3 text-gray-400 hover:text-white transition-colors text-sm tracking-wide"
                  >
                    (555) 123-4567
                  </a>
                  <p className="mt-1 text-gray-600 text-xs">Mon–Fri 8AM–6PM · Sat 9AM–2PM</p>
                  <div className="glow-line glow-topl" />
                  <div className="glow-line glow-bottoml" />
                  <div className="glow-line glow-leftl" />
                  <div className="glow-line glow-rightl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Book Online */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div>
              <p className="text-[#4F46E5] font-semibold text-sm mb-3 uppercase tracking-wider">
                Schedule Online
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-5">
                Book Your Appointment in <span className="gradient-text">60 Seconds</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Pick a service, choose a time, and you&apos;re all set. We&apos;ll confirm
                your appointment instantly. New patients are always welcome.
              </p>

              {/* Contact Details */}
              <div className="space-y-5">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#4F46E5]/10 flex items-center justify-center shrink-0">
                      <item.icon className="text-[#4F46E5]" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-0.5">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-gray-900 font-medium hover:text-[#4F46E5] transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-gray-900 font-medium">{item.value}</p>
                      )}
                      {item.sub && (
                        <p className="text-gray-600 text-sm">{item.sub}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Office Hours */}
              <div className="mt-8 bg-gradient-to-br from-[#F0F4FF] to-white p-6 rounded-2xl border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#4F46E5]/10 flex items-center justify-center">
                    <FiClock className="text-[#4F46E5]" size={18} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Office Hours
                  </h3>
                </div>
                <div className="space-y-2.5">
                  {hours.map((h) => (
                    <div key={h.day} className="flex justify-between text-sm">
                      <span className="text-gray-600">{h.day}</span>
                      <span className="font-medium text-gray-900">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Booking Widget */}
            <BookingWidget />
          </div>
        </div>
      </section>

      {/* Message Form + Map */}
      <section className="py-16 sm:py-20 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div>
              <p className="text-[#4F46E5] font-semibold text-sm mb-3 uppercase tracking-wider">
                Prefer a Callback?
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Send Us a Message
              </h2>
              <ContactForm />
            </div>

            {/* Map */}
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden border border-gray-100 h-64 sm:h-80 bg-gradient-to-br from-[#F0F4FF] to-[#EDE9FE] flex items-center justify-center">
                <div className="text-center">
                  <FiMapPin className="text-[#4F46E5] mx-auto mb-2" size={32} />
                  <p className="text-sm text-gray-500">Map Embed Area</p>
                  <p className="text-xs text-gray-400 mt-1">
                    123 Wellness Ave, Springfield
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
