'use client';

import { useUser } from "@stackframe/stack";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Youtube, Play, BookOpen, Star, Zap, Globe } from "lucide-react";

export default function Home() {
  const user = useUser();
  const router = useRouter();
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleStartLearning = async () => {
    if (!youtubeUrl.trim()) return;
    
    if (!user) {
      router.push('/handler/sign-up');
      return;
    }

    setIsLoading(true);
    // Extract video ID from URL
    const videoId = extractVideoId(youtubeUrl);
    if (videoId) {
      router.push(`/learn?v=${videoId}`);
    } else {
      alert('Please enter a valid YouTube URL');
      setIsLoading(false);
    }
  };

  const extractVideoId = (url: string): string | null => {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Youtube className="text-red-500" size={32} />
          <h1 className="text-2xl font-bold text-gray-800">ClipLearn</h1>
        </div>
        <div>
          {user ? (
            <Link 
              href="/dashboard"
              className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
            >
              Dashboard
            </Link>
          ) : (
            <Link 
              href="/handler/sign-in"
              className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
            >
              Sign In
            </Link>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="bg-red-100 p-4 rounded-full">
              <Youtube className="text-red-600" size={48} />
            </div>
          </div>
          
          <h2 className="text-6xl font-bold text-gray-900 mb-6">
            Learn French from YouTube
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Paste any French YouTube video URL. We'll create interactive transcripts 
            with fill-in-the-blank exercises and build your vocabulary! 🎥🇫🇷
          </p>

          {/* YouTube URL Input */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <label className="block text-left text-sm font-semibold text-gray-700 mb-3">
                🎬 Paste YouTube URL
              </label>
              <input
                type="text"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder:text-gray-400 bg-white mb-4"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleStartLearning();
                }}
              />
              <button
                onClick={handleStartLearning}
                disabled={!youtubeUrl.trim() || isLoading}
                className="w-full bg-gradient-to-r from-red-600 to-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>Loading...</>
                ) : (
                  <>
                    <Play size={24} />
                    Start Learning
                  </>
                )}
              </button>
            </div>

            {/* Example Videos */}
            <div className="mt-6 text-sm text-gray-600">
              <p className="mb-2">💡 Tip: Use videos with captions/subtitles for best results!</p>
              <p className="text-xs">Try searching YouTube for: "France 24 français" or "apprendre français"</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <h3 className="text-3xl font-bold text-center mb-12">How It Works</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard
            icon={<Youtube size={32} />}
            step="1"
            title="Paste YouTube URL"
            description="Any French video - news, movies, vlogs, anything!"
          />
          <FeatureCard
            icon={<Play size={32} />}
            step="2"
            title="Watch 30s Clips"
            description="We break it into bite-sized learning moments"
          />
          <FeatureCard
            icon={<BookOpen size={32} />}
            step="3"
            title="Fill in the Blanks"
            description="Interactive transcripts test your listening"
          />
          <FeatureCard
            icon={<Star size={32} />}
            step="4"
            title="Build Vocabulary"
            description="Save words you learn to your personal list"
          />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container mx-auto px-4 py-20 bg-gray-50 rounded-3xl">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Why ClipLearn?</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl">
              <Zap className="text-yellow-500 mx-auto mb-3" size={32} />
              <h4 className="font-semibold mb-2">Real French</h4>
              <p className="text-sm text-gray-600">Learn from native speakers in authentic contexts</p>
            </div>
            <div className="bg-white p-6 rounded-xl">
              <Globe className="text-blue-500 mx-auto mb-3" size={32} />
              <h4 className="font-semibold mb-2">Any Video</h4>
              <p className="text-sm text-gray-600">Use content you're actually interested in</p>
            </div>
            <div className="bg-white p-6 rounded-xl">
              <Star className="text-purple-500 mx-auto mb-3" size={32} />
              <h4 className="font-semibold mb-2">Track Progress</h4>
              <p className="text-sm text-gray-600">Build your vocabulary list over time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center text-gray-600 border-t mt-20">
        <p className="mb-2">Built for VIBE25-4 Hackathon 🚀</p>
        <p className="text-sm mb-2">
          Built with Stack Auth • Random Labs • Lingo.dev • S2.dev
        </p>
        <p className="text-xs text-gray-500">
          Learn French from any YouTube video with interactive transcripts
        </p>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, step, title, description }: { 
  icon: React.ReactNode; 
  step: string;
  title: string; 
  description: string;
}) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition text-center">
      <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl mx-auto mb-4">
        {step}
      </div>
      <div className="text-blue-600 mb-4 flex justify-center">{icon}</div>
      <h4 className="text-xl font-semibold mb-2">{title}</h4>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}
