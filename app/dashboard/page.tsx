"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "@/lib/i18n";
import Navbar from "@/components/Navbar";

interface Post {
  id: string;
  content: string;
  platform: string;
  type: string;
  generatedAt: string;
  used: boolean;
}

export default function Dashboard() {
  const { t } = useTranslation();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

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

  const platformColors: Record<string, string> = { linkedin: "#0077b5", twitter: "#1da1f2", "dev.to": "#0a0a0a" };

  return (
    <>
      <Navbar />
      <main className="min-h-screen px-6 md:px-10 pt-24 pb-12" style={{ background: "var(--bg-primary)" }}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold">{t.dashboard.title}</h1>
              <p style={{ color: "var(--text-secondary)" }}>{t.dashboard.subtitle}</p>
            </div>
            <button onClick={generatePosts} disabled={generating} className="btn-primary disabled:opacity-50">
              {generating ? t.dashboard.generating : t.dashboard.generate}
            </button>
          </div>

          {loading ? (
            <div className="text-center py-20" style={{ color: "var(--text-muted)" }}>Loading...</div>
          ) : posts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-lg mb-6" style={{ color: "var(--text-secondary)" }}>{t.dashboard.noPosts}</p>
              <button onClick={generatePosts} disabled={generating} className="btn-primary disabled:opacity-50">
                {generating ? t.dashboard.generating : t.dashboard.generate}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <div key={post.id} className="card" style={{ opacity: post.used ? 0.5 : 1, borderColor: post.used ? "var(--accent)" : undefined }}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: platformColors[post.platform] || "#888" }} />
                      <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>{post.platform}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--accent-light)", color: "var(--accent)" }}>{post.type}</span>
                    </div>
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>{new Date(post.generatedAt).toLocaleTimeString()}</span>
                  </div>
                  <p className="whitespace-pre-wrap leading-relaxed" style={{ color: "var(--text-primary)" }}>{post.content}</p>
                  <div className="flex gap-2 mt-4">
                    <button onClick={() => navigator.clipboard.writeText(post.content)} className="btn-secondary !px-4 !py-2 text-xs">
                      {t.dashboard.copy}
                    </button>
                    {!post.used && (
                      <button onClick={() => markUsed(post.id)} className="text-xs px-4 py-2 rounded-xl transition-colors" style={{ background: "rgba(34, 197, 94, 0.15)", color: "#22c55e", border: "1px solid rgba(34, 197, 94, 0.3)" }}>
                        {t.dashboard.markPosted}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
