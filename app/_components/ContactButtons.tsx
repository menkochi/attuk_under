export const EMAIL = "priya@askthetherapist.co.uk";
export const WHATSAPP_URL = "https://wa.me/447386115523";

type ContactButtonsProps = {
  className?: string;
  /** Pre-fills the subject line when someone clicks "Send an email". */
  emailSubject?: string;
};

export default function ContactButtons({ className = "mt-8", emailSubject }: ContactButtonsProps) {
  const mailto = emailSubject ? `mailto:${EMAIL}?subject=${encodeURIComponent(emailSubject)}` : `mailto:${EMAIL}`;

  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2.5 rounded-[10px] bg-[#e79a3c] px-7 py-[14px] text-white shadow-[0_8px_24px_rgba(231,154,60,0.32)] transition-transform hover:-translate-y-px"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[18px] w-[18px]">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.121.554 4.112 1.523 5.837L.057 23.882a.5.5 0 0 0 .61.61l6.045-1.466A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.944 9.944 0 0 1-5.073-1.384l-.363-.214-3.761.912.932-3.66-.236-.376A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
        </svg>
        Drop me a message
      </a>
      <a
        href={mailto}
        className="inline-flex items-center justify-center rounded-[10px] border border-[#ddd7cf] bg-white px-7 py-[14px] text-[#203a6b] transition-colors hover:border-[#203a6b]"
      >
        Send an email
      </a>
    </div>
  );
}
