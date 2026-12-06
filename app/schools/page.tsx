import type { Metadata } from "next";
import ContactButtons from "../_components/ContactButtons";
import FlowArrow from "../_components/FlowArrow";
import SiteFooter from "../_components/SiteFooter";
import SiteHeader from "../_components/SiteHeader";
import {
  FaqList,
  QuoteMark,
  ServiceCards,
  StartingPointCards,
  StepList,
  type Faq,
  type Service,
  type StartingPoint,
  type Step,
} from "../_components/Sections";

/* Schools page — served at "/schools".
   Same structure as the parents page (app/page.tsx).

   DRAFT CONTENT: the wording below is placeholder text written to fit the layout.
   Anything marked DRAFT needs checking with Priya before it goes live — in particular
   which services are offered to schools and how they work. Facts reused from the
   parents page (areas covered, ages, school experience, EHC) are already accurate. */

const EMAIL_SUBJECT = "School enquiry";

export const metadata: Metadata = {
  title: "For schools",
  description: "Speech and language therapy for pupils and support for school staff in Greenwich and Bexley, London.",
};

// DRAFT
const startingPoints: StartingPoint[] = [
  {
    title: "I’d like to know whether a pupil needs speech and language support.",
    desc: "I can look at how they understand and communicate in class, and share what I find with you and their family.",
    drawing: "M5 5h22v16H15l-6 5v-5H5zM10 13l4 4 8-8",
    colour: "bg-[#eef6f2]",
  },
  {
    title: "I’d like our staff to feel more confident supporting communication.",
    desc: "I can show teachers and support staff practical ways to help children join in, share their ideas and feel understood.",
    drawing: "M11 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 27v-2a7 7 0 0 1 14 0v2M22 14a3.5 3.5 0 1 0 0-7M20 19a6 6 0 0 1 8 6v2",
    colour: "bg-[#fbeddc]",
  },
  {
    title: "A pupil needs speech and language advice for an EHC needs assessment.",
    desc: "I can assess the pupil and write a report describing their needs and the support that would help them in school.",
    drawing: "M8 4h11l6 6v18H8zM19 4v6h6M12 16h9M12 20h9M12 24h5",
    colour: "bg-[#edf1fa]",
  },
];

// DRAFT
const services: Service[] = [
  {
    title: "Speech and Language Therapy for pupils",
    drawing: "M5 10a6 6 0 0 1 6-6h14a6 6 0 0 1 6 6v6a6 6 0 0 1-6 6H15l-6 5v-5a6 6 0 0 1-4-6zM11 12h14M11 16h9M34 11a6 6 0 0 1 5 6v6a6 6 0 0 1-4 6v5l-6-5h-8a6 6 0 0 1-5-3",
    desc: "I assess pupils’ speech, language and communication and work with them in school on goals that matter in the classroom, from following instructions to sharing their ideas with friends.",
  },
  {
    title: "Training and advice for staff",
    drawing: "M6 8h32v20H6zM22 28v6M15 38l7-4 7 4M12 15h14M12 20h20",
    desc: "I help teachers and support staff understand each pupil’s communication and sensory needs, and give them strategies they can use straight away in lessons and around school.",
  },
];

// DRAFT
const steps: Step[] = [
  {
    title: "Get in touch",
    drawing: "M4 7h24v18H4zM4 8l12 9L28 8",
    desc: "Send me an email or a WhatsApp message to ask about speech and language support for your school.",
  },
  {
    title: "Tell me about your pupils",
    drawing: "M4 5h20v14H13l-6 5v-5H4zM10 10h8m-8 4h5m9-4h4v15h-4v4l-5-4h-5",
    desc: "Share a little about the pupils you’re thinking of and what you’d most like help with. We’ll talk through what would make the biggest difference for them and your staff.",
  },
  {
    title: "Agree the support",
    drawing: "M5 7h22v20H5zM5 12h22M11 4v6m10-6v6m-10 9 3 3 7-7",
    desc: "We’ll agree whether to start with assessments, therapy sessions, staff training or a mix, and how I’ll fit in with your school’s routines.",
  },
  {
    title: "Review progress together",
    drawing: "M11 6H6v22h20V6h-5M11 4h10v5H11zM10 15l2 2 3-4m3 3h4m-12 7 2 2 3-4m3 3h4",
    desc: "I’ll share clear, practical updates with staff and families and we’ll review progress together, deciding what to focus on next.",
  },
];

// DRAFT (first two answers reuse facts from the parents page)
const faqs: Faq[] = [
  {
    question: "Which areas do you cover?",
    answer: [
      "I work with schools across Greenwich and Bexley. If your school is further away, get in touch and we can talk about what’s possible.",
    ],
  },
  {
    question: "What ages do you work with?",
    answer: [
      "I generally work with children aged 2 to 16, so I can support pupils in nurseries, primary schools and secondary schools.",
    ],
  },
  {
    question: "Can you contribute to an EHC needs assessment?",
    answer: [
      "Yes. A full speech and language assessment gives a detailed picture of a pupil’s communication. The report can be shared with the school and the family, and can contribute to a request for an Education, Health and Care (EHC) needs assessment.",
    ],
  },
  {
    question: "Do you offer training for staff?",
    answer: [
      "Yes. Training is tailored to your school and the pupils you support. It can cover practical strategies for supporting communication in class, or focus on how to support specific pupils.",
    ],
  },
  {
    question: "How do you keep parents involved?",
    answer: [
      "Families know their children best, so I keep them involved from the start. With the school’s agreement, I share what I’ve noticed and suggest ideas they can try at home, so the same strategies are used at school and at home.",
    ],
  },
];

export default function SchoolsPage() {
  return (
    <main className="min-h-screen bg-[#f7f4ef] text-[#203a6b]">

      <SiteHeader active="schools" emailSubject={EMAIL_SUBJECT} />

      {/* ── Hero ── */}
      <section className="bg-[#fcfaf7] px-5 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:items-center lg:gap-10">

            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#eaf4f0] px-3.5 py-1.5 text-[#3d8069]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3d8069]" />
                Working with schools in Greenwich and Bexley
              </div>

              <h1 className="leading-[1.02] tracking-[-0.04em] text-[#203a6b]">
                Helping every pupil{" "}
                <span className="text-[#e79a3c]">find their voice</span>
              </h1>

              <p className="card-heading mt-6 max-w-lg leading-snug text-[#5c6472]">
                Speech and language therapy for pupils and support for school staff in Greenwich and Bexley, London
              </p>

              <ContactButtons emailSubject={EMAIL_SUBJECT} />
            </div>

            {/* TODO: replace with a classroom or school photo */}
            <div className="overflow-hidden rounded-[20px] bg-[#efe7db]">
              <img
                src="/images/sunlit-playroom.webp"
                alt="Wooden blocks, a toy car and stacking cups in a sunlit room"
                width={1536}
                height={1024}
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover sm:aspect-[16/9] lg:aspect-[4/3]"
              />
            </div>

          </div>
        </div>
      </section>

      {/* ── Starting points ── */}
      <section aria-labelledby="starting-points-heading" className="border-y border-[#e7dfd3] bg-[#f7f4ef] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 id="starting-points-heading" className="leading-[1.1] tracking-[-0.03em]">
            Where would you like to start?
          </h2>
          <StartingPointCards points={startingPoints} />
          <ContactButtons emailSubject={EMAIL_SUBJECT} />
        </div>
      </section>

      {/* ── Services ── */}
      <section className="bg-[#1e3660] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="leading-[1.1] tracking-[-0.03em] text-white">What I offer schools</h2>

          <ServiceCards services={services} />

          <div className="mt-2 flex justify-center">
            <span className="rounded-full bg-white p-1.5"><FlowArrow /></span>
          </div>

          {/* DRAFT */}
          <div className="mt-2 grid gap-6 rounded-[20px] bg-white p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-center md:p-8">
            <div>
              <h3 className="card-heading leading-snug">How I work alongside your team</h3>
              <p className="mt-3 max-w-3xl leading-[1.75] text-[#5c6472]">
                I start with how each pupil communicates and what helps them feel comfortable enough to join in. Then I show staff how to use everyday moments in class to give pupils more ways to take part.
              </p>
              <p className="mt-3 max-w-3xl leading-[1.75] text-[#5c6472]">
                That might be answering a question in a lesson, asking a friend to play or telling a teacher they need help. I’ll model strategies with your staff and help them build these moments into routines they already have.
              </p>
            </div>
            {/* TODO: replace with a school photo */}
            <img
              src="/images/pretend-tea-time.webp"
              alt="A child hands an adult a cup during pretend play"
              width={1536}
              height={1024}
              loading="lazy"
              className="aspect-[3/2] w-full rounded-[16px] object-cover"
            />
          </div>
          <ContactButtons emailSubject={EMAIL_SUBJECT} />
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="bg-[#eef6f2] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:items-start md:gap-20">

            <div>
              <h2 className="mt-3 leading-[1.1] tracking-[-0.03em]">
                What to expect
              </h2>
              <p className="mt-5 leading-[1.85] text-[#5c6472]">
                Here’s how we can get started and find the right support for your pupils and staff.
              </p>
              <ContactButtons emailSubject={EMAIL_SUBJECT} />
              {/* TODO: replace with a school photo */}
              <img
                src="/images/wooden-train-play.webp"
                alt="Two children playing together with a wooden train set"
                width={1536}
                height={1024}
                loading="lazy"
                className="mt-8 aspect-[3/2] w-full rounded-[20px] object-cover"
              />
            </div>

            <StepList steps={steps} label="Steps in getting support for your school" />

          </div>
        </div>
      </section>

      {/* ── About Priya ── */}
      <section className="border-t border-[#e7dfd3] bg-[#f7f4ef] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-2 md:items-center md:gap-20">

            <div>
              <p className="font-semibold text-[#5c6472]">About</p>
              <h2 className="mt-3 leading-[1.1] tracking-[-0.03em]">
                A little about me
              </h2>
              <div className="mt-5 grid gap-3">
                <p className="rounded-[16px] border border-[#e7dfd3] bg-white p-5 leading-[1.85] text-[#5c6472]">
                  I’m Priya Silvarajan, a Highly Specialist Speech and Language Therapist and Advanced Sensory Integration Practitioner. I’ve been a Speech and Language Therapist for nearly a decade.
                </p>
                <p className="rounded-[16px] border border-[#e7dfd3] bg-white p-5 leading-[1.85] text-[#5c6472]">
                  Over the past few years, I’ve worked in mainstream schools, helping teachers and support staff find ways for children to join in, share their ideas and feel understood. {/* DRAFT from here */}I know how busy a school day is, so I focus on strategies that fit into the routines you already have.
                </p>
              </div>
            </div>

            {/* DRAFT quote */}
            <div className="overflow-hidden rounded-[20px] border border-[#e7dfd3] bg-white shadow-[0_16px_48px_rgba(32,58,107,0.07)]">
              <div className="p-8">
                <QuoteMark />
                <p className="mt-4 leading-relaxed text-[#203a6b]">
                  Every pupil communicates in their own way, through sounds, gestures, pictures and words. I’ll help your staff build on what works for each child.
                </p>
                <div className="mt-7 flex items-center gap-3 border-t border-[#f0ebe4] pt-6">
                  <img
                    src="/ask_the_therapist_logo_vector_fixed2.svg"
                    alt=""
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-[#203a6b]">Priya Silvarajan</p>
                    <p className="text-[#8a939f]">Speech & Language Therapist</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
          <ContactButtons emailSubject={EMAIL_SUBJECT} />
        </div>
      </section>

      {/* ── FAQ ── */}
      <section aria-labelledby="faq-heading" className="border-t border-[#e7dfd3] bg-[#fcfaf7] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 id="faq-heading" className="leading-[1.1] tracking-[-0.03em]">
            Frequently asked questions from schools
          </h2>
          <FaqList faqs={faqs} />
          <ContactButtons emailSubject={EMAIL_SUBJECT} />
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="bg-[#e79a3c] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="leading-[1.1] tracking-[-0.03em] text-white">
            Let’s talk about your pupils
          </h2>
          <p className="mt-5 leading-[1.8] text-[rgba(255,255,255,0.82)]">
            Tell me a little about your school and what you’d like support with. A short message is enough to get started.
          </p>
          <ContactButtons className="mt-8 sm:justify-center" emailSubject={EMAIL_SUBJECT} />
        </div>
      </section>

      <SiteFooter />

    </main>
  );
}
