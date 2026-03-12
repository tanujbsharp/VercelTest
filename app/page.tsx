import Link from "next/link";
import Animate, { AnimateStagger } from "@/components/Animate";

export default function Home() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <Animate duration={600}>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#f0ecff] rounded-full text-[#7b5cfa] text-xs font-semibold mb-6 uppercase tracking-wide">
            Bsharp Converse
          </div>
        </Animate>
        <Animate duration={700} delay={100}>
          <h1 className="text-4xl lg:text-5xl font-bold text-[#101011] leading-tight mb-6">
            AI Powered{" "}
            <span className="gradient-text-purple">Frontline Learning.</span>
          </h1>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            We believe that better employee experience will lead to better
            customer experience. Explore our products below.
          </p>
        </Animate>

        <AnimateStagger animation="fade-up" staggerMs={150} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <Link
            href="/instant-answers"
            className="animate-on-scroll anim-fade-up group bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-8 border border-purple-100 hover:shadow-lg transition-shadow text-left"
          >
            <h3 className="text-lg font-bold text-[#101011] mb-2 group-hover:text-[#7b5cfa] transition-colors">
              Instant Answers
            </h3>
            <p className="text-sm text-gray-500">
              Smart and AI multilingual responses from your knowledge base.
            </p>
          </Link>

          <Link
            href="/ai-reports"
            className="animate-on-scroll anim-fade-up group bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100 hover:shadow-lg transition-shadow text-left"
          >
            <h3 className="text-lg font-bold text-[#101011] mb-2 group-hover:text-[#0099ff] transition-colors">
              AI Reports
            </h3>
            <p className="text-sm text-gray-500">
              Learning metrics and AI-powered reporting dashboards.
            </p>
          </Link>

          <Link
            href="/learning-pathway"
            className="animate-on-scroll anim-fade-up group bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100 hover:shadow-lg transition-shadow text-left"
          >
            <h3 className="text-lg font-bold text-[#101011] mb-2 group-hover:text-emerald-600 transition-colors">
              Learning Pathway
            </h3>
            <p className="text-sm text-gray-500">
              Step-by-step learning journeys aligned to business priorities.
            </p>
          </Link>
        </AnimateStagger>
      </div>
    </section>
  );
}
