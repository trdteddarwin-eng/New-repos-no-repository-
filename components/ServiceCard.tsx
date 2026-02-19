import Link from "next/link";
import { IconType } from "react-icons";
import { FiArrowRight } from "react-icons/fi";

interface ServiceCardProps {
  icon: IconType;
  title: string;
  description: string;
  href?: string;
}

export default function ServiceCard({ icon: Icon, title, description, href }: ServiceCardProps) {
  const content = (
    <>
      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#4F46E5]/10 group-hover:bg-gradient-to-br group-hover:from-[#4F46E5] group-hover:to-[#7C3AED] flex items-center justify-center mb-5 transition-all duration-300">
        <Icon className="text-[#4F46E5] group-hover:text-white transition-colors duration-300" size={26} />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      {href && (
        <div className="mt-4 flex items-center gap-1 text-[#4F46E5] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Learn More <FiArrowRight size={14} />
        </div>
      )}
    </>
  );

  const className =
    "group bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 hover:border-[#4F46E5]/30 hover:shadow-xl hover:shadow-[#4F46E5]/5 transition-all duration-300 block";

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
}
