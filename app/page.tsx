import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-brand-400 to-purple-400 bg-clip-text text-transparent">
          DevPulse
        </h1>
        <p className="text-xl text-gray-400 mb-4">
          Your GitHub activity. Transformed into social content. Every day.
        </p>
        <p className="text-gray-500 mb-10">
          Connect your GitHub, tell the AI who you are, and get daily posts that
          sound like you — about what you actually build.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/onboarding"
            className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Get Started Free
          </Link>
          <Link
            href="/dashboard"
            className="border border-gray-700 hover:border-gray-500 text-gray-300 px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Dashboard
          </Link>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
        <FeatureCard
          icon="1"
          title="Connect GitHub"
          desc="We read your commits, PRs, and issues to understand what you build."
        />
        <FeatureCard
          icon="2"
          title="Learn Your Voice"
          desc="Answer a few questions. The AI trains on your style and tone."
        />
        <FeatureCard
          icon="3"
          title="Post Daily"
          desc="Get 3-5 ready-to-publish posts every morning about your project."
        />
      </div>
    </main>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold mb-4">
        {icon}
      </div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-400">{desc}</p>
    </div>
  );
}
