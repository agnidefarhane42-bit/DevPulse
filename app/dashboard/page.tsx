"use client";

import { useState, useEffect } from "react";

interface Post {
  id: string;
  content: string;
  platform: string;
  type: string;
  generatedAt: string;
  used: boolean;
}

export default function Dashboard() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [username, setUsername] = useState("");

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch("/api/generate");
      const data = await res.json();
      setPosts(data.posts || []);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const generatePosts = async () => {
    setGenerating(true);
    try {
      const res = await fetch("/api/generate", { method: "POST" });
      const data = await res.json();
      setPosts(data.posts || []);
    } catch (err) {
      console.error(err);
    }
    setGenerating(false);
  };

  const markUsed = async (postId: string) => {
    setPosts(
      posts.map((p) => (p.id === postId ? { ...p, used: true } : p))
    );
  };

  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">DevPulse Dashboard</h1>
            <p className="text-gray-400 mt-1">
              Your daily content, ready to post.
            </p>
          </div>
          <button
            onClick={generatePosts}
            disabled={generating}
            className="bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            {generating ? "Generating..." : "Generate Today's Posts"}
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-500">Loading...</div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-4">
              No posts yet. Connect your GitHub and generate your first batch!
            </p>
            <button
              onClick={generatePosts}
              disabled={generating}
              className="bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white px-8 py-3 rounded-lg font-medium transition-colors"
            >
              {generating ? "Generating..." : "Generate Posts"}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post.id}
                className={`bg-gray-900 border rounded-xl p-6 ${
                  post.used ? "border-green-800 opacity-60" : "border-gray-800"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs bg-gray-800 px-3 py-1 rounded-full text-gray-400">
                    {post.platform} · {post.type}
                  </span>
                  <span className="text-xs text-gray-600">
                    {new Date(post.generatedAt).toLocaleTimeString()}
                  </span>
                </div>
                <p className="whitespace-pre-wrap text-gray-200 leading-relaxed">
                  {post.content}
                </p>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(post.content);
                    }}
                    className="text-sm border border-gray-700 text-gray-400 px-4 py-2 rounded-lg hover:border-gray-500 transition-colors"
                  >
                    Copy
                  </button>
                  {!post.used && (
                    <button
                      onClick={() => markUsed(post.id)}
                      className="text-sm bg-green-900 border border-green-700 text-green-400 px-4 py-2 rounded-lg hover:bg-green-800 transition-colors"
                    >
                      Mark as Posted
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
