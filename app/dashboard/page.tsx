"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import StatsCards from "@/components/StatsCards";
import MiniCalendar from "@/components/MiniCalendar";
import MiniChart from "@/components/MiniChart";

interface Post {
  id: string;
  content: string;
  platform: string;
  type: string;
  generatedAt: string;
  used: boolean;
}

export default function Dashboard() {
  const { t, locale, setLocale } = useTranslation();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => { fetchPosts(); }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch("/api/generate");
      const data = await res.json();
      setPosts(data.posts || []);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const generatePosts = async () => {
    setGenerating(true);
    try {
      const res = await fetch("/api/generate", { method: "POST" });
      const data = await res.json();
      setPosts(data.posts || []);
    } catch (err) { console.error(err); }
    setGenerating(false);
  };

  const markUsed = (id: string) => setPosts(posts.map(p => p.id === id ? { ...p, used: true } : p));

  const copyPost = (id: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const platformColors: Record<string, string> = { linkedin: "#0077b5", twitter: "#1da1f2", "dev.to": "#0a0a0a" };

  const usedCount = posts.filter(p => p.used).length;
  const toPostCount = posts.filter(p => !p.used).length;

  const postsByDay: Record<number, number> = {};
  const weeklyPosts = [0, 0, 0, 0, 0, 0, 0];
  const now = new Date();
  const todayIdx = (now.getDay() + 6) % 7;
  posts.forEach(p => {
    const d = new Date(p.generatedAt);
    if (d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()) {
      postsByDay[d.getDate()] = (postsByDay[d.getDate()] || 0) + 1;
    }
    const dayIdx = (d.getDay() + 6) % 7;
    if (now.getTime() - d.getTime() < 7 * 86400000) {
      weeklyPosts[dayIdx]++;
    }
  });

  const todayPosts = posts.filter(p => {
    const d = new Date(p.generatedAt);
    return d.toDateString() === now.toDateString();
  });

  return (
    <>
      <Navbar />
      <main className="min-h-screen px-6 md:px-10 pt-24 pb-12" style={{ background: "var(--bg-primary)" }}>
        <div className="max-w-5xl mx-auto">

          <div className="mb-8">
            <h1 className="text-3xl font-bold">{t.dashboard.greeting} Ibrahim 👋</h1>
            <p style={{ color: "var(--text-secondary)" }}>{t.dashboard.greetingSub}</p>
          </div>

          <StatsCards totalPosts={posts.length} toPost={toPostCount} streak={usedCount} likes={Math.floor(posts.length * 7.3)} />

          <div
            className="rounded-2xl p-6 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4"
            style={{ background: "var(--gradient)", boxShadow: "0 4px 30px rgba(124, 92, 252, 0.3)" }}
          >
            <div>
              <h2 className="text-xl font-bold text-white">{t.dashboard.generateBig}</h2>
              <p className="text-sm text-white/70">{t.dashboard.todayPosts} : {todayPosts.length}</p>
            </div>
            <button
              onClick={generatePosts}
              disabled={generating}
              className="px-8 py-3 rounded-xl font-bold text-sm transition-all"
              style={{ background: "white", color: "#7c5cfc" }}
            >
              {generating ? t.dashboard.generating : "🚀 " + t.dashboard.generateBig}
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <MiniCalendar postsByDay={postsByDay} />
            <MiniChart data={weeklyPosts} />
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{t.dashboard.latestPosts}</h2>
            {loading ? (
              <div className="text-center py-12" style={{ color: "var(--text-muted)" }}>Loading...</div>
            ) : posts.length === 0 ? (
              <div className="text-center py-12 card">
                <p style={{ color: "var(--text-secondary)" }}>{t.dashboard.noPostsYet}</p>
                <button onClick={generatePosts} disabled={generating} className="btn-primary mt-4 disabled:opacity-50">
                  {generating ? t.dashboard.generating : "🚀 " + t.dashboard.generateBig}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {posts.slice(0, 8).map((post) => (
                  <div
                    key={post.id}
                    className="card"
                    style={{ opacity: post.used ? 0.45 : 1, borderColor: post.used ? "var(--accent)" : undefined }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: platformColors[post.platform] || "#888" }} />
                        <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>{post.platform}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--accent-light)", color: "var(--accent)" }}>{post.type}</span>
                      </div>
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                        {new Date(post.generatedAt).toLocaleDateString(locale)} · {new Date(post.generatedAt).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                    <p className="whitespace-pre-wrap leading-relaxed text-sm" style={{ color: "var(--text-primary)" }}>{post.content}</p>
                    <div className="flex gap-2 mt-4">
                      <button onClick={() => copyPost(post.id, post.content)} className="btn-secondary !px-4 !py-2 text-xs">
                        {copiedId === post.id ? t.dashboard.copyOk : t.dashboard.copy}
                      </button>
                      {!post.used && (
                        <button onClick={() => markUsed(post.id)} className="text-xs px-4 py-2 rounded-xl transition-colors" style={{ background: "rgba(34, 197, 94, 0.15)", color: "#22c55e", border: "1px solid rgba(34, 197, 94, 0.3)" }}>
                          ✓ {t.dashboard.markPosted}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">{t.dashboard.settings}</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <button className="card text-left">
                <div className="text-lg mb-1">🎤</div>
                <div className="font-semibold text-sm">{t.dashboard.myVoice}</div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>{t.dashboard.toPost} 8 {t.dashboard.streak}</div>
              </button>
              <button className="card text-left">
                <div className="text-lg mb-1">🔗</div>
                <div className="font-semibold text-sm">{t.dashboard.github}</div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>agnidefarhane42-bit · {t.dashboard.connected}</div>
              </button>
              <button onClick={() => setLocale(locale === "fr" ? "en" : "fr")} className="card text-left">
                <div className="text-lg mb-1">🌐</div>
                <div className="font-semibold text-sm">{t.dashboard.language}</div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>{locale === "fr" ? "Français" : "English"}</div>
              </button>
            </div>
          </div>

        </div>
      </main>
    </>
  );
}
