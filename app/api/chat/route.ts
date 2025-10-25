import { NextRequest, NextResponse } from 'next/server';

// This endpoint provides French conversation practice
// Note: Random Labs (coding agent) was used to help BUILD this endpoint
// For conversations, we use mock AI responses (can be replaced with OpenAI/Claude in production)

export async function POST(request: NextRequest) {
  try {
    const { messages, userId } = await request.json();
    
    const lastUserMessage = messages[messages.length - 1].content;

    // TODO: Replace with actual Random Labs API integration
    // For now, using a mock response that simulates AI French tutor
    const frenchResponse = await generateFrenchResponse(lastUserMessage, messages);
    
    // TODO: Use Lingo.dev API for translation
    const translation = await translateToEnglish(frenchResponse);

    return NextResponse.json({
      response: frenchResponse,
      translation: translation,
      points: 10
    });

  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    );
  }
}

// Simulated Random Labs AI integration
// Replace with actual API call: https://randomlabs.ai/
async function generateFrenchResponse(userMessage: string, conversationHistory: any[]) {
  // This is a mock implementation
  // In production, you would call Random Labs API here
  
  const responses: { [key: string]: string } = {
    'bonjour': 'Bonjour! Comment puis-je vous aider aujourd\'hui?',
    'hello': 'Bonjour! Parlons en français. Comment allez-vous?',
    'hi': 'Salut! Comment ça va?',
    'comment allez-vous': 'Je vais très bien, merci! Et vous?',
    'bien': 'C\'est merveilleux! Voulez-vous pratiquer une conversation?',
    'oui': 'Parfait! De quoi voulez-vous parler?',
    'default': 'C\'est intéressant! Pouvez-vous me dire plus en français?'
  };

  const lowerMessage = userMessage.toLowerCase();
  
  for (const [key, value] of Object.entries(responses)) {
    if (lowerMessage.includes(key)) {
      return value;
    }
  }

  // For demo purposes, provide contextual responses
  if (lowerMessage.length < 5) {
    return 'Essayez de faire une phrase complète en français!';
  }

  return responses.default;
}

// Simulated Lingo.dev translation
// Replace with actual API call: https://lingo.dev/
async function translateToEnglish(frenchText: string) {
  // This is a mock implementation
  // In production, you would call Lingo.dev API here
  
  const translations: { [key: string]: string } = {
    'Bonjour! Comment puis-je vous aider aujourd\'hui?': 'Hello! How can I help you today?',
    'Bonjour! Parlons en français. Comment allez-vous?': 'Hello! Let\'s speak in French. How are you?',
    'Salut! Comment ça va?': 'Hi! How are you?',
    'Je vais très bien, merci! Et vous?': 'I\'m doing very well, thank you! And you?',
    'C\'est merveilleux! Voulez-vous pratiquer une conversation?': 'That\'s wonderful! Would you like to practice a conversation?',
    'Parfait! De quoi voulez-vous parler?': 'Perfect! What would you like to talk about?',
    'C\'est intéressant! Pouvez-vous me dire plus en français?': 'That\'s interesting! Can you tell me more in French?',
    'Essayez de faire une phrase complète en français!': 'Try to make a complete sentence in French!'
  };

  return translations[frenchText] || 'Translation: ' + frenchText;
}

