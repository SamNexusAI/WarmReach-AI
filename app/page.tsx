import Link from "next/link";
import { Zap, Send, ShieldCheck, Target } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center pt-8 pb-12 space-y-12">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-primary text-xs font-bold border border-blue-100 mb-2">
          <Zap size={14} className="mr-2 fill-primary" /> #1 Cold Outreach AI
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 leading-tight">
          Personalized <br /> <span className="text-primary">Outreach</span> in Seconds.
        </h1>
        <p className="text-slate-500 text-lg px-4">
          Stop sending generic emails. AI that researches your prospect and writes like a human.
        </p>
      </div>

      <div className="w-full grid grid-cols-1 gap-4">
        {[
          { icon: Target, title: "Deep Research", desc: "We scrape LinkedIn & web metadata" },
          { icon: Send, title: "Natural Tone", desc: "No buzzwords. High response rates." },
          { icon: ShieldCheck, title: "Proven Frameworks", desc: "Built by sales professionals." }
        ].map((feature, i) => (
          <div key={i} className="flex items-start p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <div className="bg-blue-50 p-3 rounded-2xl mr-4 text-primary">
              <feature.icon size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">{feature.title}</h3>
              <p className="text-sm text-slate-500">{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur-md border-t border-slate-100 lg:relative lg:bg-transparent lg:border-none">
        <Link 
          href="/dashboard" 
          className="flex items-center justify-center w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:bg-blue-700 transition-colors"
        >
          Start Generating Free
        </Link>
      </div>
    </div>
  );
}
