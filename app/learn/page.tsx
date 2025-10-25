'use client';

import { useState, useEffect, Suspense } from 'react';
import { useUser } from "@stackframe/stack";
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Home, Star, Volume2, Check, X, BookOpen, ChevronRight, Play, Pause } from 'lucide-react';

interface TranscriptLine {
  id: number;
  timestamp: number;
  text: string;
  words: Array<{
    word: string;
    isBlank: boolean;
  }>;
}

function LearnContent() {
  const user = useUser();
  const router = useRouter();
  const searchParams = useSearchParams();
  const videoId = searchParams.get('v');

  const [currentClipIndex, setCurrentClipIndex] = useState(0);
  const [vocabulary, setVocabulary] = useState<string[]>([]);
  const [userAnswers, setUserAnswers] = useState<{[key: number]: string}>({});
  const [showResults, setShowResults] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [clips, setClips] = useState<TranscriptLine[]>([]);
  const [isLoadingTranscript, setIsLoadingTranscript] = useState(true);
  const [transcriptError, setTranscriptError] = useState('');

  const currentClip = clips[currentClipIndex];

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  useEffect(() => {
    loadVocabulary();
    if (videoId) {
      fetchTranscript();
    }
  }, [videoId]);

  const fetchTranscript = async () => {
    setIsLoadingTranscript(true);
    setTranscriptError('');
    
    try {
      const response = await fetch(`/api/transcript?videoId=${videoId}`);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch transcript');
      }
      
      if (data.clips && data.clips.length > 0) {
        setClips(data.clips);
      } else {
        throw new Error('No transcript available for this video');
      }
    } catch (error: any) {
      console.error('Error fetching transcript:', error);
      setTranscriptError(error.message || 'Could not load transcript. Make sure the video has captions.');
      // Set fallback mock data
      setClips([
        {
          id: 0,
          timestamp: 0,
          text: "Bonjour, je m'appelle Marie et j'habite à Paris.",
          words: [
            { word: "Bonjour,", isBlank: false },
            { word: "je", isBlank: false },
            { word: "m'appelle", isBlank: true },
            { word: "Marie", isBlank: false },
            { word: "et", isBlank: false },
            { word: "j'habite", isBlank: true },
            { word: "à", isBlank: false },
            { word: "Paris.", isBlank: false },
          ]
        }
      ]);
    } finally {
      setIsLoadingTranscript(false);
    }
  };

  const loadVocabulary = async () => {
    try {
      const response = await fetch(`/api/progress?userId=${user?.id}`);
      const data = await response.json();
      setVocabulary(data.starredWords || []);
    } catch (error) {
      console.error('Error loading vocabulary:', error);
    }
  };

  const saveVocabulary = async (newWord: string) => {
    if (vocabulary.includes(newWord)) return;
    
    const updatedVocab = [...vocabulary, newWord];
    setVocabulary(updatedVocab);

    try {
      await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          starredWords: updatedVocab,
        })
      });
    } catch (error) {
      console.error('Error saving vocabulary:', error);
    }
  };

  const handleAnswerChange = (wordIndex: number, value: string) => {
    setUserAnswers({
      ...userAnswers,
      [wordIndex]: value
    });
  };

  const checkAnswers = () => {
    setShowResults(true);
  };

  const isAnswerCorrect = (wordIndex: number): boolean => {
    const correctWord = currentClip.words[wordIndex].word.toLowerCase().replace(/[,.]/, '');
    const userWord = userAnswers[wordIndex]?.toLowerCase().trim() || '';
    return correctWord === userWord;
  };

  const handleNextClip = () => {
    if (currentClipIndex < clips.length - 1) {
      setCurrentClipIndex(currentClipIndex + 1);
      setUserAnswers({});
      setShowResults(false);
    }
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'fr-FR';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  if (!user) return null;

  if (isLoadingTranscript) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">📝</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Loading Transcript...</h2>
          <p className="text-gray-600">Fetching captions from YouTube</p>
        </div>
      </div>
    );
  }

  if (!currentClip) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Transcript Available</h2>
          <p className="text-gray-600 mb-4">This video doesn't have captions.</p>
          <Link href="/">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
              Try Another Video
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-gray-600 hover:text-gray-800">
            <Home size={24} />
          </Link>
          <div>
            <h1 className="text-lg font-bold text-gray-800">French YouTube Lesson</h1>
            <p className="text-xs text-gray-500">Clip {currentClipIndex + 1} of {clips.length}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Vocabulary Count */}
          <Link href="/vocabulary">
            <div className="flex items-center gap-2 bg-purple-100 px-3 py-1.5 rounded-full cursor-pointer hover:bg-purple-200 transition">
              <BookOpen className="text-purple-600" size={16} />
              <span className="font-semibold text-purple-700 text-sm">{vocabulary.length} words</span>
            </div>
          </Link>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 py-8 max-w-5xl">
          {/* Video Player */}
          <div className="bg-black rounded-2xl overflow-hidden mb-8 aspect-video relative">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${videoId}?start=${currentClip.timestamp}&autoplay=0`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0"
            ></iframe>
          </div>

          {/* Instructions */}
          {transcriptError ? (
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg mb-6">
              <p className="text-sm text-yellow-900">
                ⚠️ <strong>Note:</strong> {transcriptError} Using demo transcript instead.
              </p>
            </div>
          ) : (
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg mb-6">
              <p className="text-sm text-blue-900 flex items-center gap-2">
                <Volume2 size={16} />
                <strong>Listen carefully</strong> and fill in the missing words! Click the speaker icon to hear it again.
              </p>
            </div>
          )}

          {/* Interactive Transcript */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Complete the Transcript</h2>
              <button
                onClick={() => speak(currentClip.text)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition"
              >
                <Volume2 size={20} />
                Play Audio
              </button>
            </div>

            {/* Transcript with blanks */}
            <div className="flex flex-wrap gap-2 text-lg leading-relaxed mb-8">
              {currentClip?.words?.map((wordObj, idx) => (
                wordObj.isBlank ? (
                  <div key={idx} className="inline-flex flex-col">
                    <input
                      type="text"
                      value={userAnswers[idx] || ''}
                      onChange={(e) => handleAnswerChange(idx, e.target.value)}
                      className={`px-3 py-1 border-2 rounded-lg text-center min-w-[100px] text-gray-900 placeholder:text-gray-400 ${
                        showResults 
                          ? isAnswerCorrect(idx)
                            ? 'border-green-500 bg-green-50'
                            : 'border-red-500 bg-red-50'
                          : 'border-gray-300 focus:border-blue-500 focus:outline-none bg-white'
                      }`}
                      disabled={showResults}
                      placeholder="____"
                    />
                    {showResults && !isAnswerCorrect(idx) && (
                      <span className="text-xs text-green-600 mt-1 text-center">
                        {wordObj.word.replace(/[,.]/, '')}
                      </span>
                    )}
                  </div>
                ) : (
                  <span key={idx} className="text-gray-800">{wordObj.word}</span>
                )
              ))}
            </div>

            {/* Action Buttons */}
            {!showResults ? (
              <button
                onClick={checkAnswers}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition flex items-center justify-center gap-2"
              >
                <Check size={20} />
                Check Answers
              </button>
            ) : (
              <div className="space-y-4">
                {/* Results */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-semibold mb-4">Your Results:</h3>
                  <div className="grid gap-3">
                    {currentClip?.words?.map((wordObj, idx) => 
                      wordObj.isBlank && (
                        <div key={idx} className="flex items-center justify-between bg-white p-3 rounded-lg">
                          <div className="flex items-center gap-3">
                            {isAnswerCorrect(idx) ? (
                              <Check className="text-green-500" size={20} />
                            ) : (
                              <X className="text-red-500" size={20} />
                            )}
                            <span className="font-medium">{wordObj.word.replace(/[,.]/, '')}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => speak(wordObj.word)}
                              className="p-1.5 hover:bg-gray-100 rounded-full transition"
                            >
                              <Volume2 size={16} className="text-gray-600" />
                            </button>
                            <button
                              onClick={() => saveVocabulary(wordObj.word.replace(/[,.]/, ''))}
                              className={`p-1.5 rounded-full transition ${
                                vocabulary.includes(wordObj.word.replace(/[,.]/, ''))
                                  ? 'bg-yellow-100 text-yellow-600'
                                  : 'hover:bg-gray-100 text-gray-600'
                              }`}
                            >
                              <Star size={16} fill={vocabulary.includes(wordObj.word.replace(/[,.]/, '')) ? 'currentColor' : 'none'} />
                            </button>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Next Clip Button */}
                {currentClipIndex < clips.length - 1 ? (
                  <button
                    onClick={handleNextClip}
                    className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition flex items-center justify-center gap-2"
                  >
                    Next Clip
                    <ChevronRight size={20} />
                  </button>
                ) : (
                  <Link href="/vocabulary">
                    <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition flex items-center justify-center gap-2">
                      <Star size={20} />
                      View Vocabulary List
                    </button>
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Progress */}
          <div className="bg-white rounded-xl p-4 flex items-center justify-between">
            <span className="text-sm text-gray-600">Progress</span>
            <div className="flex gap-2">
              {clips.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-8 h-2 rounded-full ${
                    idx < currentClipIndex ? 'bg-green-500' :
                    idx === currentClipIndex ? 'bg-blue-500' :
                    'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LearnPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <LearnContent />
    </Suspense>
  );
}

