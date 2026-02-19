import Link from "next/link";
import { FiAward, FiBookOpen, FiCheckCircle, FiCalendar } from "react-icons/fi";

const credentials = [
  "Doctor of Chiropractic (D.C.) — Palmer College of Chiropractic",
  "Board Certified by the National Board of Chiropractic Examiners",
  "Certified Chiropractic Sports Physician (CCSP)",
  "Advanced Proficiency in Activator Methods",
  "Member, American Chiropractic Association",
  "Continuing education in prenatal and pediatric chiropractic",
];

const values = [
  {
    icon: FiCheckCircle,
    title: "Evidence-Based Care",
    description:
      "We combine traditional chiropractic wisdom with modern research to provide treatments that are proven to work.",
  },
  {
    icon: FiBookOpen,
    title: "Patient Education",
    description:
      "We believe informed patients make better health decisions. We take time to explain every aspect of your care.",
  },
  {
    icon: FiAward,
    title: "Holistic Approach",
    description:
      "We treat the whole person, not just symptoms. Our care plans address the root cause for lasting results.",
  },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 bg-gradient-to-br from-white via-[#F0F4FF] to-[#EDE9FE] overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-[#4F46E5]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-[#7C3AED]/10 rounded-full blur-2xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#4F46E5]/10 text-[#4F46E5] text-sm font-medium px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-[#4F46E5] rounded-full" />
            About Us
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 max-w-2xl">
            Dedicated to Your <span className="gradient-text">Health & Wellness</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
            Learn more about our practice, our team, and our commitment to providing
            exceptional chiropractic care to our community.
          </p>
        </div>
      </section>

      {/* Doctor Bio */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Photo placeholder */}
            <div className="relative">
              <div className="w-full aspect-[4/5] rounded-3xl bg-gradient-to-br from-[#4F46E5]/10 to-[#7C3AED]/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full gradient-primary mx-auto mb-4 flex items-center justify-center">
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M6 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" />
                    </svg>
                  </div>
                  <p className="text-gray-400 text-sm">Doctor Photo</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 hidden lg:block">
                <p className="text-3xl font-bold gradient-text">15+</p>
                <p className="text-sm text-gray-600">Years of Experience</p>
              </div>
            </div>

            {/* Bio content */}
            <div>
              <p className="text-[#4F46E5] font-semibold text-sm mb-3 uppercase tracking-wider">
                Meet Your Chiropractor
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Dr. [Name]
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  With over 15 years of experience in chiropractic care, Dr. [Name]
                  founded AlignWell Chiropractic with a simple mission: to help every
                  patient achieve optimal health through expert, personalized care.
                </p>
                <p>
                  After graduating from Palmer College of Chiropractic, Dr. [Name]
                  pursued advanced training in sports rehabilitation, prenatal care,
                  and modern adjustment techniques. This diverse expertise allows for
                  a truly comprehensive approach to each patient&apos;s needs.
                </p>
                <p>
                  Outside the clinic, Dr. [Name] is an avid runner, community
                  volunteer, and dedicated advocate for natural health and wellness
                  education.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 sm:py-20 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-[#4F46E5] font-semibold text-sm mb-3 uppercase tracking-wider">
              Our Mission
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Empowering You to Live <span className="gradient-text">Pain-Free</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              At AlignWell Chiropractic, our mission is to provide the highest quality
              chiropractic care in a warm, welcoming environment. We believe that
              everyone deserves to live without pain and that proper spinal health is
              the foundation of overall wellness.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              We are committed to educating our patients, using evidence-based
              techniques, and creating individualized treatment plans that address the
              root cause of discomfort — not just the symptoms.
            </p>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div>
              <p className="text-[#4F46E5] font-semibold text-sm mb-3 uppercase tracking-wider">
                Credentials
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Certified & <span className="gradient-text">Qualified</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Our team maintains the highest standards of professional excellence
                through continuous education and certification.
              </p>
              <ul className="space-y-4">
                {credentials.map((cred) => (
                  <li key={cred} className="flex items-start gap-3">
                    <FiCheckCircle className="text-[#4F46E5] mt-1 shrink-0" size={18} />
                    <span className="text-gray-700">{cred}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Approach */}
            <div>
              <p className="text-[#4F46E5] font-semibold text-sm mb-3 uppercase tracking-wider">
                Our Approach
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
                How We <span className="gradient-text">Care for You</span>
              </h2>
              <div className="space-y-6">
                {values.map((val) => (
                  <div
                    key={val.title}
                    className="flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-[#F0F4FF] to-white border border-gray-100"
                  >
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                      <val.icon className="text-white" size={22} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{val.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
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
            Ready to Meet Our Team?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Schedule your first visit and experience the AlignWell difference.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-[#4F46E5] font-semibold px-8 py-4 rounded-full hover:bg-gray-100 transition-colors shadow-xl"
          >
            <FiCalendar />
            Book Your Appointment
          </Link>
        </div>
      </section>
    </>
  );
}
