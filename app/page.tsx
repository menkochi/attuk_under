import ContactButtons from "./_components/ContactButtons";
import FlowArrow from "./_components/FlowArrow";
import SiteFooter from "./_components/SiteFooter";
import SiteHeader from "./_components/SiteHeader";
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
} from "./_components/Sections";

/* Parents page — served at "/". The schools page lives in app/schools/page.tsx. */

const startingPoints: StartingPoint[] = [
  {
    title: "I’d like to know if my child’s speech and language are on track.",
    desc: "We can look at how they communicate now and talk about what to build on next.",
    drawing: "M5 5h22v16H15l-6 5v-5H5zM10 13l4 4 8-8",
    colour: "bg-[#eef6f2]",
  },
  {
    title: "I’d love fresh ideas for playing and chatting together.",
    desc: "I can show you ways to build language into the games and routines your child already enjoys.",
    drawing: "M5 17h10v10H5zm12 0h10v10H17zM11 5h10v10H11z",
    colour: "bg-[#fbeddc]",
  },
  {
    title: "There’s something I’d like help with.",
    desc: "Maybe it’s getting started with first words, getting stuck on words or finding it hard to join in. Tell me what you’ve noticed and we can talk through what might help.",
    drawing: "M5 5h22v16H15l-6 5v-5H5zM13 10a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3h.01",
    colour: "bg-[#edf1fa]",
  },
];

const services: Service[] = [
  {
    title: "Speech and Language Therapy",
    drawing: "M5 10a6 6 0 0 1 6-6h14a6 6 0 0 1 6 6v6a6 6 0 0 1-6 6H15l-6 5v-5a6 6 0 0 1-4-6zM11 12h14M11 16h9M34 11a6 6 0 0 1 5 6v6a6 6 0 0 1-4 6v5l-6-5h-8a6 6 0 0 1-5-3",
    desc: "I help your child understand what people say and express what they want to share. Together, we’ll work on a goal that matters to your family, from asking for help to telling you about their day.",
  },
  {
    title: "Sensory Integration",
    drawing: "M7 24a15 15 0 0 1 30 0M12 24a10 10 0 0 1 20 0M17 24a5 5 0 0 1 10 0M7 29c4-3 7-3 11 0s7 3 11 0 7-3 10 0M7 35c4-3 7-3 11 0s7 3 11 0 7-3 10 0",
    desc: "I help you understand how movement, noise, touch and other sensations affect your child during play and daily routines. We’ll explore what feels good, what feels overwhelming and what we can adapt.",
  },
];

const steps: Step[] = [
  {
    title: "Get in touch",
    drawing: "M4 7h24v18H4zM4 8l12 9L28 8",
    desc: <>Send me an email or a WhatsApp message to ask about speech and language therapy for your child.</>,
  },
  {
    title: "Tell me about your child",
    drawing: "M4 5h20v14H13l-6 5v-5H4zM10 10h8m-8 4h5m9-4h4v15h-4v4l-5-4h-5",
    desc: <>Share a little about how your child communicates, what’s going well and what you’d most like help with. We’ll talk through what matters most to you and your child.</>,
  },
  {
    title: "Book your first session",
    drawing: "M5 7h22v20H5zM5 12h22M11 4v6m10-6v6m-10 9 3 3 7-7",
    desc: <>We’ll agree whether to start with a speech and language assessment to better understand your child’s needs or a therapy session to start working on a priority you’ve identified together.</>,
  },
  {
    title: "Try ideas and make a plan",
    drawing: "M11 6H6v22h20V6h-5M11 4h10v5H11zM10 15l2 2 3-4m3 3h4m-12 7 2 2 3-4m3 3h4",
    desc: <>We’ll try practical ideas together and agree a short-term plan with goals that matter to your family. If we continue with therapy, we’ll review the plan together after every six therapy sessions and decide what to focus on next.</>,
  },
];

const faqs: Faq[] = [
  {
    question: "How can I help my child’s speech and language through play?",
    answer: [
      "The games, routines and technology your child grows up with may look different from the ones you grew up with. Our understanding of how to support children’s speech and language has grown too. In a play session, I’ll share strategies informed by current research and show you how to use them in the things your child already enjoys.",
      "That could mean joining a game with their siblings, building together or talking about a favourite video. I’ll show you how to follow your child’s lead, add words to what’s happening and give them space to share an idea or keep the game going. You’ll get to try the ideas with me and choose a few that feel natural for your family.",
      "You can book a session simply because you’d like fresh ways to play, chat and help your child build on the language they already use.",
    ],
  },
  {
    question: "Is my child’s speech and language development on track?",
    answer: [
      "If you’d like a clearer picture of how your child is getting on, you can book a speech and language screening session. I’ll spend time playing with your child, noticing how they understand and communicate, and talking with you about what you see at home.",
      "Afterwards, I’ll share what I noticed and suggest next steps. If their speech and language are developing as expected for their age, we can look at what to build on next, such as sharing longer ideas, telling you about their day or building language skills they’ll use at school. If it would help to look more closely at an area of their development, we can talk about a full assessment.",
    ],
  },
  {
    question: "Do you offer children’s speech and language therapy home visits in Greenwich and Bexley?",
    answer: [
      "Yes. I offer home visits across both Greenwich and Bexley. Send me your address and we can talk about arranging a visit during your introductory call. I occasionally travel outside the two boroughs, with priority given to local families. If you live further away, you can book an online consultation.",
    ],
  },
  {
    question: "Do I need a referral to book speech and language therapy for my child?",
    answer: [
      "No. No referral needed. You can contact me directly by email or WhatsApp. Tell me a little about your child, how they communicate now, what’s going well and what you’d like help with. That gives us a starting point for the introductory call.",
    ],
  },
  {
    question: "What ages do you work with, and what can you help my child with?",
    answer: [
      "I generally work with children aged 2 to 16. I specialise in early intervention, particularly supporting children who are developing their first words and children with sensory processing differences. We work on communication that matters in everyday life, such as asking for help, following instructions or telling you about their day. My years working in schools help me suggest strategies that fit both home and classroom routines.",
    ],
  },
  {
    question: "Does my child need a speech and language assessment before starting therapy?",
    answer: [
      "We can start with a full assessment or go straight into therapy, depending on what you need. A full assessment gives you a more detailed picture of your child’s communication and a starting point for tracking progress. It can also provide information to share with school or to contribute to a request for an Education, Health and Care (EHC) needs assessment.",
      "If you’d like practical support straight away, we can start with a therapy session. Afterwards, I’ll put together a short-term plan you can share with school if helpful. It will set out what your child can do now, what we’ll work towards over the next six weeks and what you can try at home. If therapy continues, we’ll review the plan together after every six therapy sessions.",
    ],
  },
  {
    question: "What type of speech and language therapy would work best for my child?",
    answer: [
      "I tailor sessions to how your child communicates and what you’d like to make easier for them. I encourage you to take an active part, especially with younger children. I’ll show you a strategy, give you time to try it with your child and help you notice how they respond. Together, we’ll choose one thing you feel able to use in your everyday routine.",
      "If you’d find it helpful, we can discuss recording part of a session so you can watch the strategy back or show it to someone else who regularly supports your child.",
    ],
  },
  {
    question: "How do you bring sensory integration into speech and language therapy?",
    answer: [
      "I pay attention to how your child responds to movement, noise, touch and other sensations. That helps me choose activities they feel comfortable joining in with and find natural moments to communicate.",
      "For example, if your child enjoys rocking back and forth, we might build a predictable game around that movement. I can show you how to use phrases like ‘let’s go’ or ‘stop’ as they happen, and how to respond when your child uses a movement, sound, gesture or word to tell you what they want.",
    ],
  },
  {
    question: "How many speech and language therapy sessions will my child need, and how often?",
    answer: [
      "I often suggest starting with four or six sessions. That gives us time to try strategies, see how your child responds and practise what’s working at home. How often we meet depends on your child’s goals and how much time you’d like between visits. For example, if we’re working on a specific speech sound and you feel comfortable practising at home, fortnightly sessions might suit your family.",
    ],
  },
];


export default function Page() {
  return (
    <main className="min-h-screen bg-[#f7f4ef] text-[#203a6b]">

      <SiteHeader active="parents" />

      {/* ── Hero ── */}
      <section className="bg-[#fcfaf7] px-5 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:items-center lg:gap-10">

            {/* Left */}
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#eaf4f0] px-3.5 py-1.5 text-[#3d8069]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3d8069]" />
                Next appointment available in 2 days
              </div>

              <h1 className="leading-[1.02] tracking-[-0.04em] text-[#203a6b]">
                Helping your child{" "}
                <span className="text-[#e79a3c]">find their voice</span>
              </h1>

              <p className="card-heading mt-6 max-w-lg leading-snug text-[#5c6472]">
                Children’s speech and language therapy in Greenwich and Bexley, London
              </p>

              <ContactButtons />
            </div>

            <div className="overflow-hidden rounded-[20px] bg-[#efe7db]">
              <img
                src="/images/building-a-tower-together.webp"
                alt="A girl and her father building a tower with colourful blocks"
                width={1774}
                height={887}
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover object-right sm:aspect-[16/9] lg:aspect-[4/3]"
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
          <ContactButtons />
        </div>
      </section>

      {/* ── Services ── */}
      <section className="bg-[#1e3660] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="leading-[1.1] tracking-[-0.03em] text-white">What I offer</h2>

          <ServiceCards services={services} />

          <div className="mt-2 flex justify-center">
            <span className="rounded-full bg-white p-1.5"><FlowArrow /></span>
          </div>

          <div className="mt-2 grid gap-6 rounded-[20px] bg-white p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-center md:p-8">
            <div>
              <h3 className="card-heading leading-snug">How I bring them together</h3>
              <p className="mt-3 max-w-3xl leading-[1.75] text-[#5c6472]">
                I start with what your child enjoys and what helps them feel comfortable enough to join in. Then I show you how to use those moments to connect with your child and give them ways to communicate about things that matter to them.
              </p>
              <p className="mt-3 max-w-3xl leading-[1.75] text-[#5c6472]">
                That might be asking for help, saying ‘stop’, showing you something funny or inviting you to play again. We’ll practise together during the session and find ways to build these moments into the things you already do at home.
              </p>
            </div>
            <img
              src="/images/pretend-tea-time.webp"
              alt="A child hands an adult a cup during pretend tea time"
              width={1536}
              height={1024}
              loading="lazy"
              className="aspect-[3/2] w-full rounded-[16px] object-cover"
            />
          </div>
          <ContactButtons />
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
                Here’s how we can get started and find the right support for your family.
              </p>
              <ContactButtons />
              <img
                src="/images/wooden-train-play.webp"
                alt="Two children playing together with a wooden train set"
                width={1536}
                height={1024}
                loading="lazy"
                className="mt-8 aspect-[3/2] w-full rounded-[20px] object-cover"
              />
            </div>

            <StepList steps={steps} label="Steps in getting support" />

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
                  I’m Priya Silvarajan, a Highly Specialist Speech and Language Therapist and Advanced Sensory Integration Practitioner. I’ve been a Speech and Language Therapist for nearly a decade, and when I think back on those years, it’s the little moments I remember most. A child using a new word and looking over to see if mum heard it. Two friends laughing together because one of them found a way to share a joke. A child showing their family what they want to play. I still get excited about those moments because of what they mean for the child and the people who love them.
                </p>
                <p className="rounded-[16px] border border-[#e7dfd3] bg-white p-5 leading-[1.85] text-[#5c6472]">
                  Over the past few years, I’ve worked in mainstream schools, helping teachers and support staff find ways for children to join in, share their ideas and feel understood. Over the last year, I started working with children and families in their homes, and I’ve absolutely loved getting to know families that way. Parents often tell me, <em>“I’m just not sure what to make of what I’m seeing.”</em> I really enjoy sitting down together, analysing what they’ve noticed and working out what we can try together. Sometimes that starts with something as ordinary as a favourite game they already play together. It’s a true partnership, and it’s one I cherish.
                </p>
                <p className="rounded-[16px] border border-[#e7dfd3] bg-white p-5 leading-[1.85] text-[#5c6472]">
                  I’m a learner at heart. At the moment, I’m happily getting lost in MasterClass videos and going from one subject to another because there’s always something else I want to know. And one of my favourite traditions is escaping to the magical Scottish Highlands in the last week of December. I love the quiet, the vast space and coming home feeling ready for a fresh start.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-[20px] border border-[#e7dfd3] bg-white shadow-[0_16px_48px_rgba(32,58,107,0.07)]">
              <img
                src="/images/sunlit-playroom.webp"
                alt="Wooden blocks, a toy car and stacking cups in a sunlit playroom"
                width={1536}
                height={1024}
                loading="lazy"
                className="aspect-[2/1] w-full object-cover object-[center_65%]"
              />
              <div className="p-8">
                <QuoteMark />
                <p className="mt-4 leading-relaxed text-[#203a6b]">
                  Children connect in many ways, including through sounds, gestures, pictures and words. I’ll help you build on what works for your child and your family.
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
          <ContactButtons />
        </div>
      </section>

      {/* ── FAQ ── */}
      <section aria-labelledby="faq-heading" className="border-t border-[#e7dfd3] bg-[#fcfaf7] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 id="faq-heading" className="leading-[1.1] tracking-[-0.03em]">
            Frequently asked questions about children’s speech and language therapy
          </h2>
          <FaqList faqs={faqs} />
          <ContactButtons />
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="bg-[#e79a3c] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="leading-[1.1] tracking-[-0.03em] text-white">
            Ready to take the first step?
          </h2>
          <p className="mt-5 leading-[1.8] text-[rgba(255,255,255,0.82)]">
            Tell me a little about your child and what you’d like to explore. A short message is enough to get started.
          </p>
          <ContactButtons className="mt-8 sm:justify-center" />
        </div>
      </section>

      <SiteFooter />

    </main>
  );
}
