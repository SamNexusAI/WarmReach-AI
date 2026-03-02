"use client";

import { useState } from "react";
import { Copy, Check, Share2, Mail, Linkedin, RotateCcw } from "lucide-react";

interface ResultProps {
  data: {
    icebreaker: string;
    emailBody: string;
    linkedInMsg: string;
    followUp: string;
    subjectLines: string[];
    score: number;
  };
}

export default function ResultCard({ data }: ResultProps) {
  const [activeTab, setActiveTab] = useState<'email' | 'linkedin' | 'followup'>('email');
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getContent = () => {
    switch (activeTab) {
      case 'email': return data.emailBody;
      case 'linkedin': return data.linkedInMsg;
      case 'followup': return data.followUp;
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-6">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Score</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-primary">{data.score}%</span>
              <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full" 
                  style={{ width: `${data.score}%` }} 
                />
              </div>
            </div>
          </div>
          <button onClick={() => window.location.reload()} className="p-2 rounded-full bg-slate-50 text-slate-500">
            <RotateCcw size={20} />
          </button>
        </div>

        <div className="bg-blue-50/50 p-4 rounded-2xl mb-6">
          <p className="text-xs font-semibold text-blue-600 mb-1 uppercase">Icebreaker hook</p>
          <p className="text-sm italic text-slate-700 leading-relaxed">"{data.icebreaker}"</p>
        </div>

        <div className="flex p-1 bg-slate-100 rounded-xl mb-4">
          {(['email', 'linkedin', 'followup'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-xs font-bold rounded-lg capitalize transition-all ${
                activeTab === tab ? "bg-white text-primary shadow-sm" : "text-slate-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative">
          <div className="min-h-[200px] p-4 bg-slate-50 rounded-2xl text-slate-800 text-sm leading-relaxed whitespace-pre-wrap">
            {getContent()}
          </div>
          <button 
            onClick={() => copyToClipboard(getContent())}
            className="absolute top-2 right-2 p-3 bg-white shadow-md rounded-xl text-primary active:scale-90 transition-all"
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Mail size={16} className="text-primary" /> Subject Line Options
        </h3>
        <div className="space-y-3">
          {data.subjectLines.map((subject, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 group">
              <span className="text-sm text-slate-600 truncate mr-2">{subject}</span>
              <button 
                onClick={() => copyToClipboard(subject)}
                className="text-primary opacity-50 active:opacity-100"
              >
                <Copy size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
