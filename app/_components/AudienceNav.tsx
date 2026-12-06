import Link from "next/link";

export type Audience = "parents" | "schools";

const links: { audience: Audience; href: string; label: string }[] = [
  { audience: "parents", href: "/", label: "For parents" },
  { audience: "schools", href: "/schools", label: "For schools" },
];

/** Pill-shaped switch between the parents and schools pages. */
export default function AudienceNav({ active }: { active: Audience }) {
  return (
    <nav aria-label="Choose who the site is for">
      <ul className="inline-flex gap-1 rounded-full border border-[#ddd7cf] bg-white p-1">
        {links.map((link) => {
          const isActive = link.audience === active;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex rounded-full px-4 py-1.5 transition-colors ${
                  isActive ? "bg-[#203a6b] text-white" : "text-[#203a6b] hover:bg-[#f7f4ef]"
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
