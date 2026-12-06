import Link from "next/link";
import AudienceNav, { type Audience } from "./AudienceNav";
import ContactButtons from "./ContactButtons";

type SiteHeaderProps = {
  active: Audience;
  emailSubject?: string;
};

export default function SiteHeader({ active, emailSubject }: SiteHeaderProps) {
  return (
    <header className="border-b border-[#e0d9d0] bg-[#fcfaf7]/95 backdrop-blur-md">
      {/* Slim bar above the main header to switch between the parents and schools pages */}
      <div className="border-b border-[#e0d9d0] bg-[#f7f4ef]">
        <div className="mx-auto flex max-w-6xl justify-center px-5 py-2 sm:justify-end md:px-10">
          <AudienceNav active={active} />
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 md:px-10 md:py-4">
        <Link href="/" className="flex items-center gap-2.5 text-[#203a6b]">
          <img
            src="/ask_the_therapist_logo_vector_fixed2.svg"
            alt=""
            width={120}
            height={120}
            className="h-[120px] w-[120px] shrink-0 rounded-full object-cover"
          />
          <span className="site-wordmark leading-none tracking-[-0.02em]">Ask the Therapist</span>
        </Link>
        <ContactButtons className="w-full sm:w-auto" emailSubject={emailSubject} />
      </div>
    </header>
  );
}
