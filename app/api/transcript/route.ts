import { NextRequest, NextResponse } from 'next/server';
import { YoutubeTranscript } from 'youtube-transcript';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const videoId = searchParams.get('videoId');

  if (!videoId) {
    return NextResponse.json({ error: 'Video ID required' }, { status: 400 });
  }

  try {
    // Fetch transcript from YouTube
    const transcript = await YoutubeTranscript.fetchTranscript(videoId);
    
    // Process into 30-second clips
    const clips = processTranscriptIntoClips(transcript);
    
    return NextResponse.json({ clips });
  } catch (error: any) {
    console.error('Transcript fetch error:', error);
    return NextResponse.json(
      { error: 'Could not fetch transcript. Make sure the video has captions/subtitles.' },
      { status: 500 }
    );
  }
}

function processTranscriptIntoClips(transcript: any[]) {
  const clips = [];
  let currentClip: any[] = [];
  let clipStartTime = 0;
  let clipDuration = 0;
  
  // Group into ~30 second clips
  for (const line of transcript) {
    if (clipDuration === 0) {
      clipStartTime = line.offset / 1000; // Convert to seconds
    }
    
    currentClip.push(line);
    clipDuration += line.duration / 1000;
    
    // When we hit ~30 seconds, create a clip
    if (clipDuration >= 25 && clipDuration <= 35) {
      const fullText = currentClip.map(l => l.text).join(' ');
      const words = createFillInBlanks(fullText);
      
      clips.push({
        id: clips.length,
        timestamp: Math.floor(clipStartTime),
        text: fullText,
        words: words
      });
      
      currentClip = [];
      clipDuration = 0;
      
      // Limit to 5 clips for the demo
      if (clips.length >= 5) break;
    }
  }
  
  // Add remaining clip if any
  if (currentClip.length > 0 && clips.length < 5) {
    const fullText = currentClip.map(l => l.text).join(' ');
    const words = createFillInBlanks(fullText);
    
    clips.push({
      id: clips.length,
      timestamp: Math.floor(clipStartTime),
      text: fullText,
      words: words
    });
  }
  
  return clips;
}

function createFillInBlanks(text: string) {
  // Split into words
  const words = text.split(/\s+/);
  
  // Select ~30% of words to be blanks (nouns, verbs, adjectives)
  // For now, make every 3rd or 4th word a blank
  const processedWords = words.map((word, idx) => {
    // Skip very short words and articles
    const skipWords = ['le', 'la', 'les', 'un', 'une', 'des', 'de', 'du', 'et', 'ou', 'à', 'au', 'aux', 'ce', 'cette', 'ces'];
    const cleanWord = word.toLowerCase().replace(/[,.]/, '');
    
    if (skipWords.includes(cleanWord) || word.length < 3) {
      return { word, isBlank: false };
    }
    
    // Make every 3rd-4th meaningful word a blank
    const shouldBeBlank = idx % 3 === 0 || idx % 4 === 0;
    
    return {
      word,
      isBlank: shouldBeBlank && word.length > 3
    };
  });
  
  // Ensure we have at least 3 blanks per clip
  const blankCount = processedWords.filter(w => w.isBlank).length;
  if (blankCount < 3) {
    // Add more blanks
    for (let i = 0; i < processedWords.length && blankCount < 5; i++) {
      if (!processedWords[i].isBlank && processedWords[i].word.length > 4) {
        processedWords[i].isBlank = true;
      }
    }
  }
  
  return processedWords;
}

