const startingPoints = [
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

const services = [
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

const steps = [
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

const faqs = [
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

function FlowArrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 shrink-0">
      <path d="M12 4v15m-6-6 6 6 6-6" />
    </svg>
  );
}

function ContactButtons({ className = "mt-8" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <a
        href="https://wa.me/447386115523"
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
        href="mailto:priya@askthetherapist.co.uk"
        className="inline-flex items-center justify-center rounded-[10px] border border-[#ddd7cf] bg-white px-7 py-[14px] text-[#203a6b] transition-colors hover:border-[#203a6b]"
      >
        Send an email
      </a>
    </div>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen bg-[#f7f4ef] text-[#203a6b]">

      {/* ── Header ── */}
      <header className="border-b border-[#e0d9d0] bg-[#fcfaf7]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 md:px-10 md:py-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/ask_the_therapist_logo_vector_fixed2.svg"
              alt=""
              width={120}
              height={120}
              className="h-[120px] w-[120px] shrink-0 rounded-full object-cover"
            />
            <span className="site-wordmark leading-none tracking-[-0.02em]">Ask the Therapist</span>
          </div>
          <ContactButtons className="w-full sm:w-auto" />
        </div>
      </header>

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

      <section aria-labelledby="starting-points-heading" className="border-y border-[#e7dfd3] bg-[#f7f4ef] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 id="starting-points-heading" className="leading-[1.1] tracking-[-0.03em]">
            Where would you like to start?
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {startingPoints.map((point) => (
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
          <ContactButtons />
        </div>
      </section>

      {/* Services */}
      <section className="bg-[#1e3660] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="leading-[1.1] tracking-[-0.03em] text-white">What I offer</h2>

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

            <ol aria-label="Steps in getting support" className="grid gap-2">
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
                <svg className="h-8 w-8 text-[#e79a3c] opacity-60" viewBox="0 0 32 32" fill="currentColor">
                  <path d="M10 8C6.686 8 4 10.686 4 14c0 2.97 2.016 5.47 4.762 6.178C8.07 23.416 10.72 26 14 26v-2c-2.206 0-4-1.794-4-4v-1h1c2.206 0 4-1.794 4-4s-1.794-4-4-4zm12 0c-3.314 0-6 2.686-6 6 0 2.97 2.016 5.47 4.762 6.178C20.07 23.416 22.72 26 26 26v-2c-2.206 0-4-1.794-4-4v-1h1c2.206 0 4-1.794 4-4s-1.794-4-4-4z" />
                </svg>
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

      <section aria-labelledby="faq-heading" className="border-t border-[#e7dfd3] bg-[#fcfaf7] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 id="faq-heading" className="leading-[1.1] tracking-[-0.03em]">
            Frequently asked questions about children’s speech and language therapy
          </h2>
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

      {/* ── Footer ── */}
      <footer className="border-t border-[#e7dfd3] bg-[#fcfaf7] px-5 py-7 md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-2.5">
            <img
              src="/ask_the_therapist_logo_vector_fixed2.svg"
              alt="Ask The Therapist"
              className="h-6 w-6 rounded-full object-cover"
            />
            <span className="tracking-[-0.02em] text-[#203a6b]">Ask the Therapist</span>
          </div>
          <p className="text-[#a0a8b0]">
            © 2026 Ask the Therapist &nbsp;·&nbsp; priya@askthetherapist.co.uk
          </p>
          <p className="text-[#a0a8b0]">Registered speech and language therapist</p>
        </div>
      </footer>

    </main>
  );
}
