'use client';

import { useState, useEffect } from 'react';
import { useUser } from "@stackframe/stack";
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Home, Star, Volume2, Trash2, BookOpen } from 'lucide-react';

export default function VocabularyPage() {
  const user = useUser();
  const router = useRouter();
  const [vocabulary, setVocabulary] = useState<string[]>([]);
  const [translations, setTranslations] = useState<{[key: string]: string}>({});

  useEffect(() => {
    if (!user) {
      router.push('/');
    } else {
      loadVocabulary();
    }
  }, [user, router]);

  const loadVocabulary = async () => {
    try {
      const response = await fetch(`/api/progress?userId=${user?.id}`);
      const data = await response.json();
      setVocabulary(data.starredWords || []);
      
      // Load translations for all words
      const trans: {[key: string]: string} = {};
      for (const word of (data.starredWords || [])) {
        trans[word] = await getTranslation(word);
      }
      setTranslations(trans);
    } catch (error) {
      console.error('Error loading vocabulary:', error);
    }
  };

  const getTranslation = async (word: string): Promise<string> => {
    // Mock translations - in production, use Lingo.dev API
    const mockTranslations: {[key: string]: string} = {
      "m'appelle": "my name is / I'm called",
      "j'habite": "I live",
      "j'aime": "I like / I love",
      "cuisine": "cooking / cuisine",
      "croissants": "croissants",
      "matin": "morning",
      "vais": "go (I go)",
      "boulangerie": "bakery",
    };
    return mockTranslations[word.toLowerCase()] || "translation...";
  };

  const removeWord = async (word: string) => {
    const updated = vocabulary.filter(w => w !== word);
    setVocabulary(updated);

    try {
      await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          starredWords: updated,
        })
      });
    } catch (error) {
      console.error('Error updating vocabulary:', error);
    }
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'fr-FR';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-gray-600 hover:text-gray-800">
            <Home size={24} />
          </Link>
          <div>
            <h1 className="text-lg font-bold text-gray-800">My Vocabulary</h1>
            <p className="text-xs text-gray-500">{vocabulary.length} words saved</p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {vocabulary.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <BookOpen className="text-gray-300 mx-auto mb-4" size={64} />
            <h2 className="text-2xl font-bold text-gray-800 mb-3">No vocabulary yet!</h2>
            <p className="text-gray-600 mb-6">
              Start learning from YouTube videos and save words you want to remember.
            </p>
            <Link href="/">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition">
                Start Learning
              </button>
            </Link>
          </div>
        ) : (
          /* Vocabulary List */
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl p-6 mb-6">
              <h2 className="text-3xl font-bold mb-2">Your French Vocabulary</h2>
              <p className="opacity-90">
                Keep practicing these {vocabulary.length} words! 🌟
              </p>
            </div>

            {vocabulary.map((word, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Star className="text-yellow-500" size={20} fill="currentColor" />
                      <h3 className="text-2xl font-bold text-gray-800">{word}</h3>
                      <button
                        onClick={() => speak(word)}
                        className="p-2 hover:bg-gray-100 rounded-full transition"
                        title="Hear pronunciation"
                      >
                        <Volume2 size={20} className="text-gray-600" />
                      </button>
                    </div>
                    <p className="text-gray-600 ml-8">→ {translations[word] || 'Loading...'}</p>
                  </div>
                  
                  <button
                    onClick={() => removeWord(word)}
                    className="p-2 hover:bg-red-100 text-red-600 rounded-full transition"
                    title="Remove from vocabulary"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}

            {/* Practice Again */}
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl">
              <h3 className="font-semibold text-blue-900 mb-2">Keep Learning!</h3>
              <p className="text-sm text-blue-800 mb-4">
                The more videos you watch, the more words you'll learn.
              </p>
              <Link href="/">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                  Watch More Videos
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

