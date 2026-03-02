"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Loader2, Sparkles, User, Globe, Target } from "lucide-react";
import ResultCard from "@/components/ResultCard";

export default function GeneratePage() {
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("Researching...");
  const [result, setResult] = useState<any>(null);
  const [formData, setFormData] = useState({
    url: "",
    name: "",
    company: "",
    goal: "sales"
  });

  const generate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Perceived performance simulation text
    const phrases = ["Scanning LinkedIn...", "Analyzing website...", "Finding pain points...", "Drafting messages..."];
    let i = 0;
    const interval = setInterval(() => {
      setLoadingText(phrases[i % phrases.length]);
      i++;
    }, 1500);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      alert("Something went wrong");
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8">
        <div className="relative">
          <div className="w-24 h-24 border-4 border-slate-100 border-t-primary rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center text-primary">
            <Sparkles size={32} className="animate-pulse" />
          </div>
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-800">{loadingText}</h2>
          <p className="text-slate-500 text-sm mt-2">Our AI is crafting the perfect message...</p>
        </div>
      </div>
    );
  }

  if (result) {
    return (
      <div className="animate-in fade-in duration-500 pt-4">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Generated Result</h2>
        <ResultCard data={result} />
        <button 
          onClick={() => setResult(null)}
          className="w-full mt-6 py-4 text-slate-500 font-bold"
        >
          Create Another
        </button>
      </div>
    );
  }

  return (
    <div className="pt-4 pb-12">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">New Outreach</h1>
        <p className="text-slate-500 text-sm">Enter details to generate your sequence.</p>
      </header>

      <form onSubmit={generate} className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">LinkedIn or Website URL</label>
            <div className="relative">
              <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                required
                type="text"
                placeholder="linkedin.com/in/prospect-name"
                className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Prospect Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder="Optional"
                  className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Company</label>
              <input
                type="text"
                placeholder="Optional"
                className="w-full px-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Outreach Goal</label>
            <div className="relative">
              <Target className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <select 
                className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl appearance-none outline-none focus:ring-2 focus:ring-primary/20"
                value={formData.goal}
                onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
              >
                <option value="sales">Product/Service Sales</option>
                <option value="partnership">Strategic Partnership</option>
                <option value="hiring">Recruiting / Hiring</option>
                <option value="networking">General Networking</option>
              </select>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={!formData.url}
          className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center gap-2 active:scale-95 transition-all disabled:opacity-50"
        >
          <Sparkles size={20} /> Generate Sequence
        </button>
      </form>
    </div>
  );
}
