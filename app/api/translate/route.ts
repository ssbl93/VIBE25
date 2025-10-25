import { NextRequest, NextResponse } from 'next/server';

// Lingo.dev translation API integration
// Provides translation between French and English

export async function POST(request: NextRequest) {
  try {
    const { text, from, to } = await request.json();

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    // TODO: Replace with actual Lingo.dev API call
    // Use Lingo.dev for professional translation services
    const translation = await translateText(text, from || 'fr', to || 'en');

    return NextResponse.json({
      original: text,
      translation,
      from,
      to
    });

  } catch (error) {
    console.error('Translation API error:', error);
    return NextResponse.json(
      { error: 'Failed to translate' },
      { status: 500 }
    );
  }
}

// Simulated Lingo.dev translation
// Replace with actual API: https://lingo.dev/
async function translateText(text: string, from: string, to: string) {
  // This is a mock - use actual Lingo.dev API
  // Join their Discord for API access: https://discord.com/invite/rJ8zGYJQj5
  
  const commonPhrases: { [key: string]: string } = {
    'bonjour': 'hello',
    'merci': 'thank you',
    'au revoir': 'goodbye',
    'comment allez-vous': 'how are you',
    'je vais bien': 'I am well',
    'oui': 'yes',
    'non': 'no',
    's\'il vous plaît': 'please',
    'pardon': 'excuse me',
    'je ne comprends pas': 'I don\'t understand'
  };

  const lowerText = text.toLowerCase();
  
  if (from === 'fr' && to === 'en') {
    for (const [french, english] of Object.entries(commonPhrases)) {
      if (lowerText.includes(french)) {
        return text.replace(new RegExp(french, 'gi'), english);
      }
    }
  }

  return `[Translation of: ${text}]`;
}

