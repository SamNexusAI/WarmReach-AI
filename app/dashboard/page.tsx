import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, History, User, Building2, Calendar } from "lucide-react";

async function getRecentGenerations(userId: string) {
  return await prisma.generation.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    take: 5
  });
}

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  if (!session) return null;

  const recent = await getRecentGenerations(session.user.id);

  return (
    <div className="pt-4 pb-12 space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Hello, {session.user.name?.split(' ')[0]} 👋</h1>
          <p className="text-slate-500 text-xs">Ready to land some responses?</p>
        </div>
        <div className="h-10 w-10 bg-slate-200 rounded-full overflow-hidden">
          {session.user.image && <img src={session.user.image} alt="User" />}
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4">
        <Link 
          href="/generate"
          className="p-8 bg-primary rounded-[32px] text-white shadow-xl shadow-primary/20 flex flex-col items-center justify-center text-center space-y-4 group"
        >
          <div className="bg-white/20 p-4 rounded-full group-active:scale-90 transition-transform">
            <Plus size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold">New Outreach</h3>
            <p className="text-blue-100 text-sm opacity-80">Research and generate in 1-tap</p>
          </div>
        </Link>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-slate-800 flex items-center gap-2">
            <History size={18} /> Recent Prospects
          </h2>
          <Link href="/history" className="text-xs font-bold text-primary">View all</Link>
        </div>

        <div className="space-y-3">
          {recent.length === 0 ? (
            <div className="p-8 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-300">
              <p className="text-slate-400 text-sm">No outreach yet. Start today!</p>
            </div>
          ) : (
            recent.map((gen) => (
              <Link 
                key={gen.id} 
                href={`/history/${gen.id}`}
                className="block p-4 bg-white border border-slate-100 rounded-2xl shadow-sm active:bg-slate-50"
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 font-bold text-slate-800">
                      <User size={14} className="text-slate-400" />
                      {gen.prospectName || "Unknown Prospect"}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Building2 size={12} />
                      {gen.prospectCompany || "Unknown Company"}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] text-slate-400 font-medium">
                      {new Date(gen.createdAt).toLocaleDateString()}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-green-50 text-green-600 rounded-full border border-green-100">
                      {gen.score}% Score
                    </span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
