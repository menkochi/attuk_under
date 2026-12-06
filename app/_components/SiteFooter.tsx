import Link from "next/link";
import { EMAIL } from "./ContactButtons";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#e7dfd3] bg-[#fcfaf7] px-5 py-7 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-2.5">
          <img
            src="/ask_the_therapist_logo_vector_fixed2.svg"
            alt=""
            className="h-6 w-6 rounded-full object-cover"
          />
          <span className="tracking-[-0.02em] text-[#203a6b]">Ask the Therapist</span>
        </div>
        <nav aria-label="Footer" className="flex gap-5">
          <Link href="/" className="font-normal text-[#a0a8b0] hover:text-[#203a6b]">For parents</Link>
          <Link href="/schools" className="font-normal text-[#a0a8b0] hover:text-[#203a6b]">For schools</Link>
        </nav>
        <p className="text-[#a0a8b0]">
          © 2026 Ask the Therapist &nbsp;·&nbsp;{" "}
          <a href={`mailto:${EMAIL}`} className="font-normal hover:text-[#203a6b]">{EMAIL}</a>
        </p>
        <p className="text-[#a0a8b0]">Registered speech and language therapist</p>
      </div>
    </footer>
  );
}
