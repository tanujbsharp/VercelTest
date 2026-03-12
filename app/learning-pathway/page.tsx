import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Animate, { AnimateStagger } from "@/components/Animate";

export const metadata: Metadata = {
  title: "Learning Pathway — Build Step-by-Step Learning Journeys",
  description:
    "Build step-by-step learning pathways that guide your team from onboarding to mastery — structured, time-bound, and aligned to business priorities.",
  openGraph: {
    title: "Learning Pathway | Bsharp Converse",
    description:
      "Build step-by-step learning pathways that guide your team from onboarding to mastery.",
    images: [
      "https://framerusercontent.com/images/UjegWdJxy3rQM8dBgsyUD1VOvQ.png",
    ],
  },
};

const IMG = {
  hero: "https://framerusercontent.com/images/UcKkUs24hUnatR1GEd5QBbiRNI.png",
  card1:
    "https://framerusercontent.com/images/SVNQEBnoiOQwwDIOc5N4RKa3Fw.png",
  card2:
    "https://framerusercontent.com/images/4dBCevT8ZPICvQprrYzhsioGrM.png",
  card3:
    "https://framerusercontent.com/images/SGBvCWa3lyoCe1UYdAfLDv7MTU.png",
  structured:
    "https://framerusercontent.com/images/UcKkUs24hUnatR1GEd5QBbiRNI.png",
  groupAssign:
    "https://framerusercontent.com/images/sWOVaDOlMZ4GjLwFEkO5wt2ERLw.png",
  timeBound:
    "https://framerusercontent.com/images/HqUZjo3rhUhE4snyEsZ3G7rdxQ.png",
  priority:
    "https://framerusercontent.com/images/FUxaQkWZ5bMCVmeRdY44wEagO2E.png",
  progress:
    "https://framerusercontent.com/images/oQlDGrya3p48ZqnVuEoYQJifY.png",
  bgBlur:
    "https://framerusercontent.com/images/qxT6t3bXpc2wqDfJebfxAPJv1g.png",
  secShield:
    "https://framerusercontent.com/images/ML9AXIZuzGXplOd9ESrzIy3qqQ.png",
  secDB:
    "https://framerusercontent.com/images/JpmGaog1VG6kvc3elTKyw085wg.png",
  secLock:
    "https://framerusercontent.com/images/nVFxrtEEVTexLqPHMqpJAWp1Hk.png",
  secAudit:
    "https://framerusercontent.com/images/J8jf4ZdX7O6KoT4RbfSYployED4.png",
  brainIcon:
    "https://framerusercontent.com/images/5gpBTpUzyWfKY1BZHep2qT2UbzQ.png",
  blog1:
    "https://framerusercontent.com/images/K5e4mDnwxJBTP8aaqnAt74WFNM.png",
  blog2:
    "https://framerusercontent.com/images/ab2I7suFzHhIU2CfeMsCTvffgg.png",
  blog3:
    "https://framerusercontent.com/images/GdZlTxrusBXGRE4HE7W547Xc1M.png",
};

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="pt-12 pb-20 px-6 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto text-center">
        <Animate duration={700}>
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-4">
            <span className="gradient-text-purple">Learning Pathway</span>
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-6">
            Build clear, step by step journeys that help your team learn and grow
            with ease.
          </p>
        </Animate>
        <Animate animation="fade-up" duration={600} delay={150}>
          <div className="flex flex-wrap gap-4 justify-center mb-14">
            <Link
              href="https://bsharpcorp.com/contact-sales"
              className="px-6 py-3 bg-[#7b5cfa] text-white font-semibold rounded-full hover:bg-[#6a4de8] transition-colors"
            >
              Request a demo
            </Link>
            <Link
              href="https://converse.bsharpcorp.com/celebrate/proceed_signup"
              className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-full hover:border-gray-400 hover:bg-gray-50 transition-colors"
            >
              Sign up for free
            </Link>
          </div>
        </Animate>

        <Animate animation="fade-up" duration={700} delay={250}>
          <div className="text-center mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-[#101011] mb-2">
              Guide learners from
            </h2>
            <p className="text-2xl lg:text-3xl font-bold gradient-text-purple">
              Start to Skill
            </p>
          </div>
        </Animate>

        <Animate animation="scale-in" duration={900} delay={400}>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 max-w-4xl mx-auto">
            <Image
              src={IMG.hero}
              alt="Sales Training Pathway dashboard"
              width={1080}
              height={720}
              className="w-full h-auto"
              unoptimized
              priority
            />
          </div>
        </Animate>
      </div>
    </section>
  );
}

// ─── Complex Challenges ──────────────────────────────────────────────────────
const challengeCards = [
  {
    title: "Contextual Learning",
    desc: "Learning requirement is based on profile, cohort and expertise. Learning must be directed to the right people to be relevant.",
    img: IMG.card1,
  },
  {
    title: "Time-Bound Progress",
    desc: "Learning works best when there is a shared sense of pace — so teams know when to progress, complete, and move forward.",
    img: IMG.card2,
  },
  {
    title: "Priority Alignment",
    desc: "Learning should reflect current business priorities, not just available content, so effort is focused where impact is needed.",
    img: IMG.card3,
  },
];

function ComplexChallenges() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <Animate>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#101011] mb-2">
            Complex Challenges Demand
          </h2>
          <p className="text-3xl lg:text-4xl font-bold gradient-text-purple italic mb-6">
            Guided Learning
          </p>
          <p className="text-gray-500 max-w-2xl mx-auto mb-14">
            Teams need guided learning that builds understanding step by step -
            covering all the dimensions required to respond effectively.
          </p>
        </Animate>

        <AnimateStagger animation="fade-up" className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {challengeCards.map((c) => (
            <div
              key={c.title}
              className="animate-on-scroll anim-fade-up bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-left"
            >
              <div className="relative rounded-xl overflow-hidden mb-5 h-56">
                <Image
                  src={c.img}
                  alt={c.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <h3 className="text-lg font-bold text-[#101011] mb-2">
                {c.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </AnimateStagger>
      </div>
    </section>
  );
}

// ─── Alignment to Priority ───────────────────────────────────────────────────
function AlignmentToPriority() {
  return (
    <section className="py-20 px-6 bg-[#fafafa]">
      <div className="max-w-6xl mx-auto text-center">
        <Animate>
          <p className="text-gray-500 text-lg mb-2">The Metric this Impacts:</p>
          <h2 className="text-3xl lg:text-4xl font-bold gradient-text-purple mb-14">
            Alignment to Priority
          </h2>
        </Animate>

        <AnimateStagger animation="fade-up" className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="animate-on-scroll anim-fade-up bg-[#2196F3] rounded-2xl p-8 text-white text-center">
            <p className="text-5xl font-bold mb-4">10</p>
            <p className="text-white/90 text-sm leading-relaxed">
              (estimated) hours saved in follow-up with team for completing
              courses.
            </p>
          </div>
          <div className="animate-on-scroll anim-fade-up bg-gradient-to-br from-[#FF9800] to-[#F57C00] rounded-2xl p-8 text-white text-center">
            <p className="text-sm text-white/80 mb-3">What this delivers?</p>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <p className="text-2xl font-bold">Mastery</p>
              <p className="text-white/90 text-sm">
                Enhances skills and expertise
              </p>
            </div>
          </div>
          <div className="animate-on-scroll anim-fade-up bg-[#4CAF50] rounded-2xl p-8 text-white text-center">
            <p className="text-5xl font-bold mb-4">80 %</p>
            <p className="text-white/90 text-sm leading-relaxed">
              Learners spend time on courses that align to the top priority of
              the company.
            </p>
          </div>
        </AnimateStagger>
      </div>
    </section>
  );
}

// ─── Feature Section helper ──────────────────────────────────────────────────
function FeatureSection({
  label,
  title,
  description,
  bullets,
  img,
  alt,
  reversed = false,
  accentColor = "#7b5cfa",
}: {
  label?: string;
  title: string;
  description: string;
  bullets: string[];
  img: string;
  alt: string;
  reversed?: boolean;
  accentColor?: string;
}) {
  return (
    <div className="grid lg:grid-cols-2 gap-16 items-center">
      <Animate animation={reversed ? "slide-left" : "slide-right"} duration={800} className={reversed ? "lg:order-2" : ""}>
        {label && (
          <p
            className="font-semibold text-sm uppercase tracking-wider mb-3"
            style={{ color: accentColor }}
          >
            {label}
          </p>
        )}
        <h2 className="text-3xl lg:text-4xl font-bold text-[#101011] mb-6">
          {title}
        </h2>
        <p className="text-gray-600 mb-8 leading-relaxed">{description}</p>
        <div className="space-y-4">
          {bullets.map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                style={{ backgroundColor: accentColor }}
              >
                <svg
                  className="w-3 h-3 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <p className="text-gray-700">{item}</p>
            </div>
          ))}
        </div>
      </Animate>
      <Animate
        animation={reversed ? "slide-right" : "slide-left"}
        duration={800}
        delay={150}
        className={`relative rounded-2xl overflow-hidden shadow-xl border border-gray-100 ${reversed ? "lg:order-1" : ""}`}
      >
        <Image
          src={img}
          alt={alt}
          width={800}
          height={533}
          className="w-full h-auto"
          unoptimized
        />
      </Animate>
    </div>
  );
}

// ─── Core Features ───────────────────────────────────────────────────────────
function CoreFeatures() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <Animate className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#7b5cfa] rounded-full text-white text-sm font-semibold mb-6">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            Core Features
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#101011] mb-4">
            Align Learning to{" "}
            <span className="gradient-text-purple">Business Priorities.</span>
          </h2>
        </Animate>

        <div className="space-y-24">
          <FeatureSection
            title="Structured Learning Journeys"
            description="Design learning in a logical sequence that builds capability step by step"
            bullets={[
              "Create pathways with defined sections and ordered learning modules.",
              "Control progression using completion rules.",
            ]}
            img={IMG.structured}
            alt="Structured Learning Journeys dashboard"
          />

          <FeatureSection
            title="Group Based Assignment of Pathways"
            description="Assign learning pathways to specific users, groups, roles or cohorts."
            bullets={[
              "Get answers in the same language as your question",
              "Manage rollout scope without duplicating content or pathways.",
            ]}
            img={IMG.groupAssign}
            alt="Group-based pathway assignment"
            reversed
          />

          <FeatureSection
            title="Time-Bound Completion"
            description="Keep learning on track with clear deadlines for completion."
            bullets={[
              "Easily set completion deadlines - different for different cohorts",
              "Set up auto-reminders for users for completion",
              "Track learner progress against defined timelines.",
            ]}
            img={IMG.timeBound}
            alt="Pathway deadlines and notifications"
          />

          <FeatureSection
            title="Priority Driven Learning"
            description="Ensure critical business topics get attention when it matters most."
            bullets={[
              "Mark learning pathways with defined business priority levels",
              "Surface high-priority learning ahead of optional or secondary content.",
            ]}
            img={IMG.priority}
            alt="Priority-tagged learning pathways"
            reversed
          />

          <FeatureSection
            title="Progress Tracking and Completion"
            description="Give managers and learners clear visibility into learning status"
            bullets={[
              "Monitor learner progress across modules and pathways.",
              "Enable completion states and certificates for finished pathways.",
              "Use the Conversational AI engine to understand pathway completion status.",
            ]}
            img={IMG.progress}
            alt="Progress tracking dashboard"
          />
        </div>
      </div>
    </section>
  );
}

// ─── Security ────────────────────────────────────────────────────────────────
const securityCards = [
  {
    bg: "bg-[#2196F3]",
    icon: IMG.secShield,
    text: "Enterprise-grade access controls and permissions",
  },
  {
    bg: "bg-[#FFC107]",
    icon: IMG.secDB,
    text: "Secure, tenant-isolated knowledge repositories",
  },
  {
    bg: "bg-[#009688]",
    icon: IMG.secLock,
    text: "No external data ingested or public model training",
  },
  {
    bg: "bg-[#7b5cfa]",
    icon: IMG.secAudit,
    text: "Designed for governed and auditable enterprise scaling and use.",
  },
];

function Security() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <Animate className="text-center mb-14">
          <p className="text-[#7b5cfa] font-semibold text-sm uppercase tracking-wider mb-3">
            Responsible AI
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#101011] mb-4">
            Security, Compliance &amp; Governance
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Our robust infrastructure and processes ensure your data and
            operations stay safe.
          </p>
        </Animate>

        <AnimateStagger animation="fade-up" className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {securityCards.map((c, i) => (
            <div
              key={i}
              className={`animate-on-scroll anim-fade-up ${c.bg} rounded-2xl p-8 flex items-center gap-5`}
            >
              <div className="w-14 h-14 shrink-0">
                <Image
                  src={c.icon}
                  alt=""
                  width={56}
                  height={56}
                  className="w-full h-full object-contain"
                  unoptimized
                />
              </div>
              <p className="text-white font-medium leading-relaxed">{c.text}</p>
            </div>
          ))}
        </AnimateStagger>
      </div>
    </section>
  );
}

// ─── Blog ────────────────────────────────────────────────────────────────────
const blogs = [
  {
    img: IMG.blog1,
    category: "LEARNING PATHWAY",
    title: "Why Dumping Training on Your Teams Doesn\u2019t Work",
    href: "https://www.bsharpcorp.com/blog/why-dumping-training-on-your-teams-doesnt-work-and-what-to-do-instead/",
  },
  {
    img: IMG.blog2,
    category: "LEARNING PATHWAY",
    title:
      "How AI is Changing the Way Coaches Support and Develop Their Teams",
    href: "https://www.bsharpcorp.com/blog/how-ai-is-changing-the-way-coaches/",
  },
  {
    img: IMG.blog3,
    category: "LEARNING PATHWAY",
    title: "Active Learning in the Age of AI",
    href: "https://www.bsharpcorp.com/blog/active-learning-in-the-age-of-ai/",
  },
];

function Blog() {
  return (
    <section className="py-20 px-6 bg-[#fafafa]">
      <div className="max-w-6xl mx-auto">
        <Animate className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#101011] mb-2">
            Recent Blogs
          </h2>
          <p className="text-gray-500">
            Check out our blogs on Instant Answers
          </p>
        </Animate>
        <AnimateStagger animation="fade-up" className="grid md:grid-cols-3 gap-6">
          {blogs.map((b) => (
            <Link
              key={b.title}
              href={b.href}
              className="animate-on-scroll anim-fade-up group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={b.img}
                  alt={b.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  unoptimized
                />
              </div>
              <div className="p-6 text-center">
                <p className="text-xs text-[#7b5cfa] font-semibold uppercase tracking-wider mb-2">
                  {b.category}
                </p>
                <h3 className="font-semibold text-[#101011] leading-snug group-hover:text-[#7b5cfa] transition-colors">
                  {b.title}
                </h3>
              </div>
            </Link>
          ))}
        </AnimateStagger>
      </div>
    </section>
  );
}

// ─── CTA ─────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="py-24 px-6 bg-white">
      <Animate animation="scale-in" duration={900} className="max-w-4xl mx-auto">
        <div className="bg-[#101011] rounded-3xl py-16 px-8 text-center text-white">
          <div className="w-16 h-16 mx-auto mb-6">
            <Image
              src={IMG.brainIcon}
              alt=""
              width={64}
              height={64}
              className="w-full h-full object-contain"
              unoptimized
            />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold italic mb-4">
            See Learning Pathways in action.
          </h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto">
            Book a demo to understand how your teams can get the answers they
            need &mdash; instantly.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="https://bsharpcorp.com/contact-sales"
              className="px-8 py-4 bg-[#7b5cfa] text-white font-bold rounded-full hover:bg-[#6a4de8] transition-colors"
            >
              Request a demo
            </Link>
            <Link
              href="https://converse.bsharpcorp.com/celebrate/proceed_signup"
              className="px-8 py-4 border border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
            >
              Sign up for free
            </Link>
          </div>
        </div>
      </Animate>
    </section>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default function LearningPathwayPage() {
  return (
    <>
      <Hero />
      <ComplexChallenges />
      <AlignmentToPriority />
      <CoreFeatures />
      <Security />
      <Blog />
      <CTA />
    </>
  );
}
