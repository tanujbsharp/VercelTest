import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Animate, { AnimateStagger } from "@/components/Animate";

export const metadata: Metadata = {
  title: "Instant Answers — smart and AI multilingual responses",
  description:
    "Unlock knowledge from your documents. Enable your team with instant answers. Ensure answer accuracy and information security.",
  openGraph: {
    title: "Instant Answers — smart and AI multilingual responses",
    description: "Unlock knowledge from your documents. Enable your team with instant answers.",
    images: ["https://framerusercontent.com/images/UjegWdJxy3rQM8dBgsyUD1VOvQ.png"],
  },
};

const IMG = {
  hero: "https://framerusercontent.com/images/SVNQEBnoiOQwwDIOc5N4RKa3Fw.png",
  feature1: "https://framerusercontent.com/images/4dBCevT8ZPICvQprrYzhsioGrM.png",
  feature2: "https://framerusercontent.com/images/SGBvCWa3lyoCe1UYdAfLDv7MTU.png",
  feature3: "https://framerusercontent.com/images/mBLvRkYrzlTavO2MhYZk1VNKNkk.png",
  multilingual: "https://framerusercontent.com/images/wkCwtQ6wfzZ9vLNj6b5WaRFnsRU.png",
  multilingualUI: "https://framerusercontent.com/images/Ef9NFYGrBLfhgRoti2p5QGmUM.png",
  knowledgeGap: "https://framerusercontent.com/images/qxT6t3bXpc2wqDfJebfxAPJv1g.png",
  analytics: "https://framerusercontent.com/images/IqIKMJ4J1AqWSdS7BuCNWV7W2l0.png",
  security: "https://framerusercontent.com/images/SeWRt0xjDKxHpO74YjXBXOxes.png",
  blog1: "https://framerusercontent.com/images/S9yQbbkEeReCiCgSq7p9qEufTGk.png",
  blog2: "https://framerusercontent.com/images/06pR5ngBeZZG8Piwueu0hUxzR6A.png",
  blog3: "https://framerusercontent.com/images/GdZlTxrusBXGRE4HE7W547Xc1M.png",
  icon1: "https://framerusercontent.com/images/ML9AXIZuzGXplOd9ESrzIy3qqQ.png",
  icon2: "https://framerusercontent.com/images/JpmGaog1VG6kvc3elTKyw085wg.png",
  icon3: "https://framerusercontent.com/images/nVFxrtEEVTexLqPHMqpJAWp1Hk.png",
  icon4: "https://framerusercontent.com/images/J8jf4ZdX7O6KoT4RbfSYployED4.png",
};

function Hero() {
  return (
    <section className="pt-12 pb-20 px-6 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <Animate animation="fade-up" duration={800}>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#f0ecff] rounded-full text-[#7b5cfa] text-xs font-semibold mb-6 uppercase tracking-wide">
              Bsharp Converse · Instant Answers
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-[#101011] leading-tight mb-6">
              Ask questions to your{" "}
              <span className="gradient-text-purple">secure knowledge base.</span>{" "}
              Get response in your language.
            </h1>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              Bsharp Converse effectively combines AI with an insight on how people learn. It makes learning easy and effective for Learners, L&D Managers and Business Leaders.
            </p>
            <p className="text-base text-gray-500 mb-8">
              Unlock knowledge from your documents. Enable your team with instant answers. Ensure answer accuracy and information security.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="https://bsharpcorp.com/contact-sales" className="px-6 py-3 bg-[#7b5cfa] text-white font-semibold rounded-full hover:bg-[#6a4de8] transition-colors">
                Request a demo
              </Link>
              <Link href="https://converse.bsharpcorp.com/celebrate/proceed_signup" className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-full hover:border-gray-400 hover:bg-gray-50 transition-colors">
                Sign up for free
              </Link>
            </div>
          </Animate>
          <Animate animation="scale-in" duration={900} delay={200}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#ede9fe] to-[#f5f3ff] rounded-3xl -m-4" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image src={IMG.hero} alt="Instant Answers AI interface" width={600} height={600} className="w-full h-auto" unoptimized priority />
              </div>
            </div>
          </Animate>
        </div>
      </div>
    </section>
  );
}

const benefits = [
  { title: "Immediate Answers", desc: "Teams need immediate answers while engaging customers — delays break momentum.", img: IMG.feature1, color: "from-blue-50 to-indigo-50" },
  { title: "Manager Time", desc: "Managers shouldn't spend time on transactional clarifications when they need to focus on programs and strategy.", img: IMG.feature2, color: "from-purple-50 to-violet-50" },
  { title: "Organisational Velocity", desc: "Slow access to answers reduces organizational velocity, impacting decisions and customer outcomes.", img: IMG.feature3, color: "from-fuchsia-50 to-pink-50" },
];

function Benefits() {
  return (
    <section className="py-20 px-6 bg-[#fafafa]">
      <div className="max-w-6xl mx-auto">
        <Animate className="text-center mb-12">
          <p className="text-[#7b5cfa] font-semibold text-sm uppercase tracking-wider mb-3">Why Instant Answers</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#101011]">
            Immediate answers are required to close the deal,<br className="hidden lg:block" /> close the ticket and get that five star rating.
          </h2>
        </Animate>
        <AnimateStagger animation="fade-up" className="grid md:grid-cols-3 gap-6">
          {benefits.map((b) => (
            <div key={b.title} className={`animate-on-scroll anim-fade-up bg-gradient-to-br ${b.color} rounded-2xl p-8 border border-white shadow-sm`}>
              <div className="w-14 h-14 rounded-xl overflow-hidden mb-6 shadow-md">
                <Image src={b.img} alt={b.title} width={56} height={56} className="w-full h-full object-cover" unoptimized />
              </div>
              <h3 className="text-xl font-bold text-[#101011] mb-3">{b.title}</h3>
              <p className="text-gray-600 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </AnimateStagger>
        <AnimateStagger animation="fade-up" className="mt-12 grid sm:grid-cols-2 gap-6">
          <div className="animate-on-scroll anim-fade-up bg-red-50 border border-red-100 rounded-2xl p-8 text-center">
            <div className="text-5xl font-black text-red-400 mb-2">MINUTES+</div>
            <div className="text-sm font-semibold text-red-500 uppercase tracking-widest">WITHOUT Instant Answers</div>
          </div>
          <div className="animate-on-scroll anim-fade-up bg-green-50 border border-green-100 rounded-2xl p-8 text-center">
            <div className="text-5xl font-black text-green-500 mb-2">SECONDS</div>
            <div className="text-sm font-semibold text-green-600 uppercase tracking-widest">WITH Instant Answers</div>
          </div>
        </AnimateStagger>
      </div>
    </section>
  );
}

const features = [
  { icon: IMG.icon1, text: "Firewall different knowledge areas into different channels with priority" },
  { icon: IMG.icon2, text: "Upload PDF, PPT, Word or Text Files to your knowledge base" },
  { icon: IMG.icon3, text: "Control tone of the responses to match your brand voice" },
  { icon: IMG.icon4, text: "Manage visibility and priority of each channel" },
];

function CoreFeatures() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Animate animation="slide-right" duration={800}>
            <p className="text-[#7b5cfa] font-semibold text-sm uppercase tracking-wider mb-3">Core Features</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#101011] mb-6">Your Knowledge Base,<br />Configured Your Way</h2>
            <p className="text-gray-500 mb-10">Build a secure, structured knowledge base tailored to your organisation — with full control over channels, tone, and document sources.</p>
            <div className="space-y-5">
              {features.map((f, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 mt-0.5 shadow-sm border border-gray-100">
                    <Image src={f.icon} alt="" width={40} height={40} className="w-full h-full object-cover" unoptimized />
                  </div>
                  <p className="text-gray-700 leading-relaxed">{f.text}</p>
                </div>
              ))}
            </div>
            <Link href="https://bsharpcorp.com/contact-sales" className="mt-8 inline-flex px-6 py-3 bg-[#101011] text-white font-semibold rounded-full hover:bg-gray-800 transition-colors">
              Request a demo
            </Link>
          </Animate>
          <Animate animation="slide-left" duration={800} delay={150}>
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-100">
              <Image src={IMG.multilingualUI} alt="Knowledge base channels interface" width={600} height={500} className="w-full h-auto" unoptimized />
            </div>
          </Animate>
        </div>
      </div>
    </section>
  );
}

function Multilingual() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-[#f5f3ff] to-[#ede9fe]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Animate animation="slide-right" duration={800}>
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <Image src={IMG.multilingual} alt="Multilingual AI response" width={600} height={500} className="w-full h-auto" unoptimized />
            </div>
          </Animate>
          <Animate animation="slide-left" duration={800} delay={150}>
            <p className="text-[#7b5cfa] font-semibold text-sm uppercase tracking-wider mb-3">Multilingual AI</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#101011] mb-6">Increase impact with providing the ability to get answers in mother tongue.</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">Break language barriers across your frontline team. Bsharp Converse supports 20+ languages covering India, APAC, and the World.</p>
            <div className="space-y-4">
              {["Get answers in the same language as your question", "Bsharp Converse remembers your language preference", "20+ languages covering India, APAC, World"].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#7b5cfa] flex items-center justify-center shrink-0 mt-0.5">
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

function KnowledgeGap() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Animate animation="slide-right" duration={800}>
            <p className="text-[#0099ff] font-semibold text-sm uppercase tracking-wider mb-3">Knowledge Gap Management</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#101011] mb-6">What if the knowledge base has a knowledge gap? <span className="text-[#7b5cfa]">Let us identify and fill it up.</span></h2>
            <p className="text-gray-600 mb-8 leading-relaxed">Every knowledge base has gaps. Bsharp Converse surfaces those gaps intelligently, routing unanswered questions to the right expert so they can fill them in — permanently.</p>
            <div className="space-y-5">
              {[
                { step: "1", text: "Unanswered questions are highlighted and routed to channel Expert" },
                { step: "2", text: "Expert can review questions clustered by theme and context" },
                { step: "3", text: "They can answer with text or documents to fill the gap permanently" },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#f0ecff] text-[#7b5cfa] font-bold flex items-center justify-center shrink-0 text-sm">{item.step}</div>
                  <p className="text-gray-700 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </Animate>
          <Animate animation="slide-left" duration={800} delay={150}>
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-100">
              <Image src={IMG.knowledgeGap} alt="Knowledge gap management interface" width={600} height={500} className="w-full h-auto" unoptimized />
            </div>
          </Animate>
        </div>
      </div>
    </section>
  );
}

function Analytics() {
  return (
    <section className="py-20 px-6 bg-[#fafafa]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Animate animation="slide-right" duration={800}>
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-100">
              <Image src={IMG.analytics} alt="Analytics dashboard" width={600} height={500} className="w-full h-auto" unoptimized />
            </div>
          </Animate>
          <Animate animation="slide-left" duration={800} delay={150}>
            <p className="text-[#7b5cfa] font-semibold text-sm uppercase tracking-wider mb-3">Analytics & Insights</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#101011] mb-6">Which channel is popular? How many questions are team members asking?</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">Deep insights into how your teams engage with their knowledge base — from channel popularity to individual curiosity.</p>
            <div className="space-y-4">
              {["Get insights on team usage across all channels", "Managers can track their team's engagement in real time", "Run a 'Curiosity Leaderboard' to gamify learning"].map((item, i) => (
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

const securityFeatures = [
  "Operates in a 'walled garden' using only your company knowledge base",
  "RAG based approach — your information is never exposed to public models",
  "Responsible AI with enterprise-grade access controls and permissions",
  "Secure, tenant-isolated knowledge repositories",
  "No external data ingested or public model training",
  "Designed for governed and auditable enterprise scaling",
];

function Security() {
  return (
    <section className="py-20 px-6 bg-[#101011] text-white">
      <div className="max-w-6xl mx-auto">
        <Animate className="text-center mb-14">
          <p className="text-[#c9c3ff] font-semibold text-sm uppercase tracking-wider mb-3">Security & Compliance</p>
          <h2 className="text-3xl lg:text-4xl font-bold">It&apos;s safe and secure, so that you can <span className="gradient-text-purple">scale it with confidence.</span></h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">Our robust infrastructure and processes ensure your data and operations stay safe at every scale.</p>
        </Animate>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimateStagger animation="fade-up" className="grid sm:grid-cols-2 gap-5">
            {securityFeatures.map((f, i) => (
              <div key={i} className="animate-on-scroll anim-fade-up bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/[0.08] transition-colors">
                <div className="w-8 h-8 rounded-full bg-[#7b5cfa]/20 text-[#c9c3ff] flex items-center justify-center mb-3">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">{f}</p>
              </div>
            ))}
          </AnimateStagger>
          <Animate animation="scale-in" duration={800} delay={200}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <Image src={IMG.security} alt="Security architecture" width={600} height={500} className="w-full h-auto" unoptimized />
            </div>
          </Animate>
        </div>
      </div>
    </section>
  );
}

function VideoSection() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <Animate>
          <p className="text-[#7b5cfa] font-semibold text-sm uppercase tracking-wider mb-3">See It In Action</p>
          <h2 className="text-3xl font-bold text-[#101011] mb-10">Watch how Instant Answers works</h2>
        </Animate>
        <Animate animation="scale-in" duration={900} delay={200}>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 aspect-video">
            <iframe src="https://www.youtube.com/embed/ziE8WbabRes?si=T3uLfJ_b2MJtwfI7&iv_load_policy=3&rel=0&modestbranding=1&playsinline=1" title="Instant Answers demo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="absolute inset-0 w-full h-full" />
          </div>
        </Animate>
      </div>
    </section>
  );
}

const blogs = [
  { img: IMG.blog1, title: "Your Knowledge Base, Now a Multilingual Chatbot", href: "https://bsharpcorp.com/blog" },
  { img: IMG.blog2, title: "5 ways Instant Answers Can Help Your Team's Everyday Tasks", href: "https://bsharpcorp.com/blog" },
  { img: IMG.blog3, title: "Knowledge Gaps in your Knowledge Base", href: "https://bsharpcorp.com/blog" },
];

function Blog() {
  return (
    <section className="py-20 px-6 bg-[#fafafa]">
      <div className="max-w-6xl mx-auto">
        <Animate className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#101011]">Check out our blogs on Instant Answers</h2>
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

function CTA() {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-[#7b5cfa] to-[#9a4deb]">
      <Animate animation="fade-up" className="max-w-3xl mx-auto text-center text-white">
        <h2 className="text-4xl lg:text-5xl font-bold mb-6">See Instant Answers in action.</h2>
        <p className="text-lg text-white/80 mb-10">Book a demo to understand how your teams can get the answers they need — instantly.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="https://bsharpcorp.com/contact-sales" className="px-8 py-4 bg-white text-[#7b5cfa] font-bold rounded-full hover:bg-gray-50 transition-colors shadow-lg">Book a free demo today</Link>
          <Link href="https://converse.bsharpcorp.com/celebrate/proceed_signup" className="px-8 py-4 bg-white/20 text-white border border-white/30 font-semibold rounded-full hover:bg-white/30 transition-colors backdrop-blur-sm">Sign up for free</Link>
        </div>
      </Animate>
    </section>
  );
}

export default function InstantAnswersPage() {
  return (
    <>
      <Hero />
      <Benefits />
      <CoreFeatures />
      <Multilingual />
      <KnowledgeGap />
      <Analytics />
      <Security />
      <VideoSection />
      <Blog />
      <CTA />
    </>
  );
}
