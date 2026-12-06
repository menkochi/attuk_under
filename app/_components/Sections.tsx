import type { ReactNode } from "react";
import FlowArrow from "./FlowArrow";

/* Building blocks shared by the parents and schools pages.
   Each page supplies its own content; these keep the look identical. */

export type StartingPoint = { title: string; desc: string; drawing: string; colour: string };
export type Service = { title: string; desc: string; drawing: string };
export type Step = { title: string; desc: ReactNode; drawing: string };
export type Faq = { question: string; answer: string[] };

/** Quote-style cards under "Where would you like to start?" */
export function StartingPointCards({ points }: { points: StartingPoint[] }) {
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-3">
      {points.map((point) => (
        <article key={point.title} className="rounded-[20px] border border-[#e7dfd3] bg-white p-6">
          <div className={`inline-flex rounded-[12px] p-2 ${point.colour}`}>
            <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="black" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8">
              <path d={point.drawing} />
            </svg>
          </div>
          <h3 className="card-heading mt-4 leading-snug">“{point.title}”</h3>
          <p className="mt-3 leading-[1.75] text-[#5c6472]">{point.desc}</p>
        </article>
      ))}
    </div>
  );
}

/** White service cards on the navy "What I offer" section. */
export function ServiceCards({ services }: { services: Service[] }) {
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2">
      {services.map((service) => (
        <article key={service.title} className="rounded-[20px] bg-white p-6 md:p-8">
          <svg aria-hidden="true" viewBox="0 0 44 44" fill="none" stroke="black" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-14 w-14">
            <path d={service.drawing} />
          </svg>
          <h3 className="card-heading mt-3 leading-snug">{service.title}</h3>
          <p className="mt-3 leading-[1.75] text-[#5c6472]">{service.desc}</p>
        </article>
      ))}
    </div>
  );
}

/** Numbered journey with arrows between each step. */
export function StepList({ steps, label }: { steps: Step[]; label: string }) {
  return (
    <ol aria-label={label} className="grid gap-2">
      {steps.map((step, index) => (
        <li key={step.title} className="grid gap-2">
          {index > 0 && <span className="mx-auto"><FlowArrow /></span>}
          <div className="rounded-[16px] border border-black bg-white p-5">
            <div className="flex items-center gap-3">
              <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="black" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 shrink-0">
                <path d={step.drawing} />
              </svg>
              <h3 className="card-heading leading-snug">{step.title}</h3>
            </div>
            <p className="mt-1.5 leading-[1.75] text-[#5c6472]">{step.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Expandable FAQ list. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="mt-8 grid gap-3">
      {faqs.map(({ question, answer }) => (
        <details key={question} className="group rounded-[16px] border border-[#e7dfd3] bg-white">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-[16px] p-5 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
            <span className="card-heading leading-snug">{question}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" className="h-6 w-6 shrink-0">
              <path d="M5 12h14" />
              <path d="M12 5v14" className="group-open:hidden" />
            </svg>
          </summary>
          <div className="space-y-3 px-5 pb-5 font-normal leading-[1.75] text-[#5c6472]">
            {answer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </details>
      ))}
    </div>
  );
}

/** Quote mark used on the "About" card. */
export function QuoteMark() {
  return (
    <svg aria-hidden="true" className="h-8 w-8 text-[#e79a3c] opacity-60" viewBox="0 0 32 32" fill="currentColor">
      <path d="M10 8C6.686 8 4 10.686 4 14c0 2.97 2.016 5.47 4.762 6.178C8.07 23.416 10.72 26 14 26v-2c-2.206 0-4-1.794-4-4v-1h1c2.206 0 4-1.794 4-4s-1.794-4-4-4zm12 0c-3.314 0-6 2.686-6 6 0 2.97 2.016 5.47 4.762 6.178C20.07 23.416 22.72 26 26 26v-2c-2.206 0-4-1.794-4-4v-1h1c2.206 0 4-1.794 4-4s-1.794-4-4-4z" />
    </svg>
  );
}
