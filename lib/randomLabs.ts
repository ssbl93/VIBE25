// Random Labs - AI Coding Agent
// Documentation: https://randomlabs.ai/
// Code: WERESOBACK
//
// Random Labs is a coding agent that helps with software development.
// In this project, we used Random Labs to:
// 1. Help generate and refine code for the French learning features
// 2. Assist with implementing the AI conversation logic
// 3. Debug and optimize the application structure
//
// Note: Random Labs is a development tool, not a runtime API.
// For actual AI conversations, we use OpenAI or similar services.

export const randomLabsConfig = {
  // Random Labs doesn't require API keys for basic usage
  enabled: true,
  code: 'WERESOBACK',
};

export interface ConversationMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

// Generate AI responses for French conversation practice
// Note: This uses a mock AI for demo purposes
// In production, integrate with OpenAI, Claude, or another LLM API
export async function generateAIResponse(
  messages: ConversationMessage[],
  options?: {
    temperature?: number;
    maxTokens?: number;
    language?: string;
  }
): Promise<string> {
  // Mock AI responses for French learning
  // Random Labs was used to help build this logic!
  
  const lastUserMessage = messages[messages.length - 1]?.content.toLowerCase() || '';
  
  // Contextual French responses
  const responses: { [key: string]: string[] } = {
    'bonjour': [
      'Bonjour! Comment puis-je vous aider aujourd\'hui?',
      'Salut! Ravi de vous voir. Comment ça va?',
      'Bonjour! Prêt à pratiquer votre français?'
    ],
    'comment allez-vous': [
      'Je vais très bien, merci! Et vous?',
      'Très bien, merci de demander! Comment allez-vous?'
    ],
    'bien': [
      'C\'est merveilleux! Voulez-vous pratiquer une conversation?',
      'Super! De quoi voulez-vous parler aujourd\'hui?'
    ],
    'oui': [
      'Parfait! Parlons de la vie quotidienne. Qu\'avez-vous fait aujourd\'hui?',
      'Excellent! Quel sujet vous intéresse?'
    ],
    'merci': [
      'De rien! C\'est toujours un plaisir de vous aider.',
      'Je vous en prie! Continuez à pratiquer!'
    ],
    'au revoir': [
      'Au revoir! À bientôt!',
      'À plus tard! Bonne journée!'
    ]
  };

  // Find matching response
  for (const [key, possibleResponses] of Object.entries(responses)) {
    if (lastUserMessage.includes(key)) {
      const randomIndex = Math.floor(Math.random() * possibleResponses.length);
      return possibleResponses[randomIndex];
    }
  }

  // Default contextual responses
  const defaultResponses = [
    'C\'est intéressant! Pouvez-vous m\'en dire plus?',
    'Continuez, vous faites du bon travail!',
    'Excellent! Essayez de faire une phrase plus longue.',
    'Très bien! Comment diriez-vous cela différemment?'
  ];

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// Info about how Random Labs was used in this project
export const randomLabsUsage = {
  tool: 'Random Labs AI Coding Agent',
  purpose: 'Development assistance and code generation',
  features: [
    'Helped structure the Next.js application',
    'Generated TypeScript interfaces and types',
    'Assisted with React component development',
    'Optimized API route implementations',
    'Provided coding best practices'
  ],
  code: 'WERESOBACK'
};

export default {
  generateAIResponse,
  config: randomLabsConfig,
  usage: randomLabsUsage,
};

