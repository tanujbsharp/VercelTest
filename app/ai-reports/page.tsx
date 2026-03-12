import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Animate, { AnimateStagger } from "@/components/Animate";

export const metadata: Metadata = {
  title: "Learning Metrics — AI Reports",
  description:
    "A reporting tool that's ready to evolve with your needs. Use AI to query learning engagement data using natural language.",
  openGraph: {
    title: "Learning Metrics | Build Flexible Data Collection Forms with AI",
    description: "Use AI to query engagement metrics and save the results as reports for continuously updated views.",
    images: ["https://framerusercontent.com/images/UjegWdJxy3rQM8dBgsyUD1VOvQ.png"],
  },
};

const IMG = {
  hero: "https://framerusercontent.com/images/3WtwGndR2HDH6FhmLgc0DwjpmvQ.png",
  feature1: "https://framerusercontent.com/images/PhilCX32XhnVd1HSREW9LuEQIgI.png",
  feature2: "https://framerusercontent.com/images/RBJyVaMfaXIn11NxKmh5qvFxHpI.png",
  feature3: "https://framerusercontent.com/images/lESGNSxtNC1rfoNKrdJKcFQ5Ec.png",
  feature4: "https://framerusercontent.com/images/lcvlSYpSjXYoXWZit2edDnOLtvY.png",
  overview: "https://framerusercontent.com/images/qRkqC2AaQVx7KCX8uFZ5vpV57o.png",
  blog1: "https://framerusercontent.com/images/K5e4mDnwxJBTP8aaqnAt74WFNM.png",
  blog2: "https://framerusercontent.com/images/ab2I7suFzHhIU2CfeMsCTvffgg.png",
  blog3: "https://framerusercontent.com/images/GdZlTxrusBXGRE4HE7W547Xc1M.png",
};

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="pt-12 pb-20 px-6 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto text-center">
        <Animate duration={600}>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#f0ecff] rounded-full text-[#7b5cfa] text-xs font-semibold mb-6 uppercase tracking-wide">
            Bsharp Converse · AI Reports
          </div>
        </Animate>
        <Animate duration={700} delay={100}>
          <h1 className="text-4xl lg:text-6xl font-bold text-[#101011] leading-tight mb-4">
            <span className="gradient-text-purple">Learning</span> Metrics
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-10">
            Know what&apos;s happening. Understanding participation and knowledge gaps.
          </p>
        </Animate>
        <Animate animation="fade-up" duration={600} delay={200}>
          <div className="flex flex-wrap gap-4 justify-center mb-14">
            <Link href="https://bsharpcorp.com/contact-sales" className="px-6 py-3 bg-[#7b5cfa] text-white font-semibold rounded-full hover:bg-[#6a4de8] transition-colors">
              Request a demo
            </Link>
            <Link href="https://converse.bsharpcorp.com/celebrate/proceed_signup" className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-full hover:border-gray-400 hover:bg-gray-50 transition-colors">
              Sign up for free
            </Link>
          </div>
        </Animate>
        <Animate animation="scale-in" duration={900} delay={350}>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 max-w-4xl mx-auto">
            <Image src={IMG.hero} alt="Learning Metrics dashboard" width={1080} height={1080} className="w-full h-auto" unoptimized priority />
          </div>
        </Animate>
      </div>
    </section>
  );
}

// ─── Ready-Made Views ─────────────────────────────────────────────────────────
function ReadyMadeViews() {
  return (
    <section className="py-20 px-6 bg-[#fafafa]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Animate animation="slide-right" duration={800}>
            <p className="text-[#7b5cfa] font-semibold text-sm uppercase tracking-wider mb-3">Ready-Made Reports</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#101011] mb-6">
              Start with ready made views across key learning activities
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Track overall activity, progress, and completion across learning initiatives. Get a clear, consolidated view of how your learning programs are progressing overall.
            </p>
            <div className="space-y-4">
              {[
                "Monitor completion status across modules, pathways, and learning activities",
                "Access pre-built reports for Daily Learning, Content, Pathways, Smart Coach, and Instant Answers",
                "Get the right level of visibility for administrators and team managers",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#7b5cfa] flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  </div>
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </Animate>
          <Animate animation="slide-left" duration={800} delay={150}>
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-100">
              <Image src={IMG.overview} alt="Ready-made reports dashboard" width={800} height={533} className="w-full h-auto" unoptimized />
            </div>
          </Animate>
        </div>
      </div>
    </section>
  );
}

// ─── Perspectives ─────────────────────────────────────────────────────────────
function Perspectives() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Animate animation="slide-right" duration={800}>
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-100">
              <Image src={IMG.feature1} alt="Multi-perspective analysis" width={600} height={600} className="w-full h-auto" unoptimized />
            </div>
          </Animate>
          <Animate animation="slide-left" duration={800} delay={150}>
            <p className="text-[#0099ff] font-semibold text-sm uppercase tracking-wider mb-3">Multiple Perspectives</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#101011] mb-6">
              Develop perspective by seeing the learning program from different angles
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Fine-tune results with the report builder for more precise control. View learning activity at the company level to understand overall adoption, then zoom into teams to see how learning is unfolding.
            </p>
            <div className="space-y-4">
              {[
                "View learning activity at the company level to understand overall adoption",
                "Zoom into teams to see how learning is unfolding",
                "Fine-tune results with the report builder for more precise control",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#0099ff] flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  </div>
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </Animate>
        </div>
      </div>
    </section>
  );
}

// ─── AI Query ─────────────────────────────────────────────────────────────────
const aiFeatures = [
  { title: "Natural Language Queries", desc: "Use AI to query learning engagement data using natural language — no SQL or complex filters needed.", img: IMG.feature2 },
  { title: "Save as Dashboards", desc: "Save AI-generated reports as dashboards for updated, ongoing views that stay current.", img: IMG.feature3 },
  { title: "Minutes of Customization", desc: "Set up customized reports in minutes with AI Reports — not hours or days.", img: IMG.feature4 },
];

function AIQuery() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-[#f5f3ff] to-[#ede9fe]">
      <div className="max-w-6xl mx-auto">
        <Animate className="text-center mb-14">
          <p className="text-[#7b5cfa] font-semibold text-sm uppercase tracking-wider mb-3">AI-Powered Reports</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#101011] mb-4">
            Make your own reports <span className="text-[#7b5cfa]">(Pilot)</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Use AI to query engagement metrics and save the results as reports for continuously updated views.
          </p>
        </Animate>

        <AnimateStagger animation="fade-up" className="grid md:grid-cols-3 gap-6">
          {aiFeatures.map((f) => (
            <div key={f.title} className="animate-on-scroll anim-fade-up bg-white rounded-2xl p-6 border border-white shadow-sm">
              <div className="relative rounded-xl overflow-hidden mb-5 h-48">
                <Image src={f.img} alt={f.title} fill className="object-cover" unoptimized />
              </div>
              <h3 className="text-lg font-bold text-[#101011] mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </AnimateStagger>
      </div>
    </section>
  );
}

// ─── Security ─────────────────────────────────────────────────────────────────
function Security() {
  return (
    <section className="py-20 px-6 bg-[#101011] text-white">
      <div className="max-w-6xl mx-auto">
        <Animate className="text-center mb-14">
          <p className="text-[#c9c3ff] font-semibold text-sm uppercase tracking-wider mb-3">Responsible AI</p>
          <h2 className="text-3xl lg:text-4xl font-bold">
            It&apos;s safe and secure, so that you can <span className="gradient-text-purple">scale it with confidence.</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Our robust infrastructure and processes ensure your data and operations stay safe. No external data ingested or public model training.
          </p>
        </Animate>

        <AnimateStagger animation="fade-up" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            "No external data ingested or public model training",
            "Enterprise-grade access controls and permissions",
            "Responsible AI — designed for governed and auditable scaling",
          ].map((f, i) => (
            <div key={i} className="animate-on-scroll anim-fade-up bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/[0.08] transition-colors">
              <div className="w-8 h-8 rounded-full bg-[#7b5cfa]/20 text-[#c9c3ff] flex items-center justify-center mb-3">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">{f}</p>
            </div>
          ))}
        </AnimateStagger>
      </div>
    </section>
  );
}

// ─── Blog ─────────────────────────────────────────────────────────────────────
const blogs = [
  { img: IMG.blog1, title: "Active Learning in the Age of AI", href: "https://www.bsharpcorp.com/blog/active-learning-in-the-age-of-ai/" },
  { img: IMG.blog2, title: "How AI is Changing the Way Coaches Support and Develop Their Teams", href: "https://www.bsharpcorp.com/blog/how-ai-is-changing-the-way-coaches/" },
  { img: IMG.blog3, title: "Why Dumping Training on Your Teams Doesn't Work", href: "https://www.bsharpcorp.com/blog/why-dumping-training-on-your-teams-doesnt-work-and-what-to-do-instead/" },
];

function Blog() {
  return (
    <section className="py-20 px-6 bg-[#fafafa]">
      <div className="max-w-6xl mx-auto">
        <Animate className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#101011]">Check out our blogs on Reports</h2>
        </Animate>
        <AnimateStagger animation="fade-up" className="grid md:grid-cols-3 gap-6">
          {blogs.map((b) => (
            <Link key={b.title} href={b.href} className="animate-on-scroll anim-fade-up group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="relative h-48 overflow-hidden">
                <Image src={b.img} alt={b.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" unoptimized />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-[#101011] leading-snug group-hover:text-[#7b5cfa] transition-colors">{b.title}</h3>
                <div className="mt-4 flex items-center gap-1 text-[#7b5cfa] text-sm font-medium">
                  Read more
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </div>
              </div>
            </Link>
          ))}
        </AnimateStagger>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-[#7b5cfa] to-[#9a4deb]">
      <Animate animation="fade-up" className="max-w-3xl mx-auto text-center text-white">
        <h2 className="text-4xl lg:text-5xl font-bold mb-6">See Learning Metrics in action.</h2>
        <p className="text-lg text-white/80 mb-10">Book a demo to understand how your teams can get the answers they need — instantly.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="https://bsharpcorp.com/contact-sales" className="px-8 py-4 bg-white text-[#7b5cfa] font-bold rounded-full hover:bg-gray-50 transition-colors shadow-lg">Book a free demo today</Link>
          <Link href="https://converse.bsharpcorp.com/celebrate/proceed_signup" className="px-8 py-4 bg-white/20 text-white border border-white/30 font-semibold rounded-full hover:bg-white/30 transition-colors backdrop-blur-sm">Sign up for free</Link>
        </div>
      </Animate>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AIReportsPage() {
  return (
    <>
      <Hero />
      <ReadyMadeViews />
      <Perspectives />
      <AIQuery />
      <Security />
      <Blog />
      <CTA />
    </>
  );
}
