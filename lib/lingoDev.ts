// Lingo.dev translation integration
// Documentation: https://lingo.dev/
// Discord: https://discord.com/invite/rJ8zGYJQj5

export const lingoDevConfig = {
  apiKey: process.env.LINGO_API_KEY || '',
  apiUrl: 'https://api.lingo.dev',
};

export interface TranslationRequest {
  text: string;
  sourceLang: string;
  targetLang: string;
}

export interface TranslationResponse {
  translatedText: string;
  sourceLang: string;
  targetLang: string;
  confidence?: number;
}

// Translate text using Lingo.dev
export async function translateText(
  text: string,
  sourceLang: string = 'fr',
  targetLang: string = 'en'
): Promise<string> {
  try {
    // TODO: Replace with actual Lingo.dev API call
    // Join their Discord for API access and documentation
    
    const response = await fetch(`${lingoDevConfig.apiUrl}/translate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${lingoDevConfig.apiKey}`,
      },
      body: JSON.stringify({
        text,
        source_language: sourceLang,
        target_language: targetLang,
      }),
    });

    if (!response.ok) {
      throw new Error('Lingo.dev API request failed');
    }

    const data = await response.json();
    return data.translated_text || data.translation || text;
    
  } catch (error) {
    console.error('Lingo.dev API error:', error);
    // Return fallback
    return `[Translation: ${text}]`;
  }
}

// Batch translate multiple texts
export async function batchTranslate(
  texts: string[],
  sourceLang: string = 'fr',
  targetLang: string = 'en'
): Promise<string[]> {
  try {
    const translations = await Promise.all(
      texts.map(text => translateText(text, sourceLang, targetLang))
    );
    return translations;
  } catch (error) {
    console.error('Batch translation error:', error);
    return texts.map(text => `[Translation: ${text}]`);
  }
}

export default {
  translateText,
  batchTranslate,
  config: lingoDevConfig,
};

