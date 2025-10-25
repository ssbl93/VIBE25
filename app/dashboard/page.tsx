'use client';

import { useUser } from "@stackframe/stack";
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect } from 'react';
import { MessageCircle, Trophy, TrendingUp, Target, BookOpen, Settings, LogOut } from 'lucide-react';

export default function DashboardPage() {
  const user = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  if (!user) return null;

  const stats = {
    totalPoints: 245,
    streak: 3,
    conversationsToday: 2,
    wordsLearned: 47,
    level: 'Beginner',
    progress: 35
  };

  const achievements = [
    { id: 1, name: 'First Conversation', icon: '💬', unlocked: true },
    { id: 2, name: '3 Day Streak', icon: '🔥', unlocked: true },
    { id: 3, name: '50 Words', icon: '📚', unlocked: false },
    { id: 4, name: 'Perfect Week', icon: '⭐', unlocked: false },
  ];

  const learningPaths = [
    { id: 1, name: 'Greetings & Basics', progress: 80, total: 10 },
    { id: 2, name: 'Ordering Food', progress: 40, total: 15 },
    { id: 3, name: 'Travel Phrases', progress: 0, total: 12 },
    { id: 4, name: 'Business French', progress: 0, total: 20, locked: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🇫🇷</span>
            <h1 className="text-2xl font-bold text-gray-800">Parlez</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">Hi, {user.displayName || 'Learner'}!</span>
            <Link href="/handler/sign-out" className="text-gray-600 hover:text-gray-800">
              <LogOut size={20} />
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Overview */}
            <div className="grid md:grid-cols-4 gap-4">
              <StatCard
                icon={<Trophy className="text-yellow-500" size={24} />}
                value={stats.totalPoints}
                label="Total Points"
                color="bg-yellow-50"
              />
              <StatCard
                icon={<span className="text-2xl">🔥</span>}
                value={`${stats.streak} days`}
                label="Current Streak"
                color="bg-orange-50"
              />
              <StatCard
                icon={<MessageCircle className="text-blue-500" size={24} />}
                value={stats.conversationsToday}
                label="Today's Chats"
                color="bg-blue-50"
              />
              <StatCard
                icon={<BookOpen className="text-green-500" size={24} />}
                value={stats.wordsLearned}
                label="Words Learned"
                color="bg-green-50"
              />
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-xl font-bold mb-4">Continue Learning</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <Link
                  href="/"
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-red-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition"
                >
                  <MessageCircle size={32} />
                  <div>
                    <h3 className="font-semibold">Learn from YouTube</h3>
                    <p className="text-sm opacity-90">Paste a French video URL</p>
                  </div>
                </Link>
                <Link
                  href="/vocabulary"
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl hover:shadow-lg transition"
                >
                  <BookOpen size={32} />
                  <div>
                    <h3 className="font-semibold">My Vocabulary</h3>
                    <p className="text-sm opacity-90">Review saved words</p>
                  </div>
                </Link>
              </div>
            </div>

            {/* Learning Paths */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-xl font-bold mb-4">Learning Paths</h2>
              <div className="space-y-4">
                {learningPaths.map((path) => (
                  <LearningPathCard key={path.id} path={path} />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Level Progress */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Current Level</h3>
                <Target className="text-blue-500" size={20} />
              </div>
              <div className="text-center py-4">
                <div className="text-4xl font-bold text-blue-600 mb-2">{stats.level}</div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div
                    className="bg-blue-600 h-3 rounded-full transition-all"
                    style={{ width: `${stats.progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600">{stats.progress}% to Intermediate</p>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-semibold mb-4">Recent Achievements</h3>
              <div className="grid grid-cols-2 gap-3">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-3 rounded-xl text-center ${
                      achievement.unlocked ? 'bg-yellow-50' : 'bg-gray-100 opacity-50'
                    }`}
                  >
                    <div className="text-3xl mb-1">{achievement.icon}</div>
                    <p className="text-xs font-medium">{achievement.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Daily Goal */}
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl shadow-sm p-6">
              <h3 className="font-semibold mb-2">Daily Goal</h3>
              <p className="text-sm opacity-90 mb-4">Practice for 15 minutes</p>
              <div className="w-full bg-white/30 rounded-full h-2 mb-2">
                <div className="bg-white h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
              <p className="text-xs">9 of 15 minutes completed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, value, label, color }: {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  color: string;
}) {
  return (
    <div className={`${color} rounded-xl p-4`}>
      <div className="flex items-center gap-3">
        <div>{icon}</div>
        <div>
          <div className="text-2xl font-bold">{value}</div>
          <div className="text-xs text-gray-600">{label}</div>
        </div>
      </div>
    </div>
  );
}

function LearningPathCard({ path }: { path: any }) {
  const progressPercentage = (path.progress / path.total) * 100;

  return (
    <div className={`p-4 rounded-xl border ${path.locked ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-md cursor-pointer'} transition`}>
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-semibold">{path.name}</h4>
        {path.locked && <span className="text-xl">🔒</span>}
      </div>
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
        <span>{path.progress} / {path.total} lessons</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-green-500 h-2 rounded-full transition-all"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>
    </div>
  );
}

