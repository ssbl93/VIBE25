import { NextRequest, NextResponse } from 'next/server';

// This endpoint would use S2.dev for data storage and retrieval
// S2.dev provides API and data management capabilities

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');

  if (!userId) {
    return NextResponse.json({ error: 'User ID required' }, { status: 400 });
  }

  try {
    // TODO: Replace with actual S2.dev API call
    // S2.dev would store and retrieve user progress data
    const userProgress = await getUserProgress(userId);
    
    return NextResponse.json(userProgress);
  } catch (error) {
    console.error('Progress API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch progress' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId, points, streak, wordsLearned } = await request.json();

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 });
    }

    // TODO: Replace with actual S2.dev API call
    // S2.dev would store the progress data
    const updatedProgress = await updateUserProgress(userId, { points, streak, wordsLearned });

    return NextResponse.json(updatedProgress);
  } catch (error) {
    console.error('Progress update error:', error);
    return NextResponse.json(
      { error: 'Failed to update progress' },
      { status: 500 }
    );
  }
}

// S2.dev integration for persistent storage
async function getUserProgress(userId: string) {
  // Using S2.dev to store user progress
  const apiKey = process.env.S2_API_KEY;
  const apiUrl = process.env.S2_API_URL || 'https://api.s2.dev';

  try {
    // Try to fetch from S2.dev
    const response = await fetch(`${apiUrl}/users/${userId}`, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.log('S2.dev fetch error, using defaults:', error);
  }

  // Return default data for new users
  return {
    userId,
    streak: 1,
    starredWords: [],
    lastPracticeDate: new Date().toISOString(),
    completedDialogues: [],
    level: 'beginner',
  };
}

async function updateUserProgress(userId: string, data: any) {
  // Save to S2.dev
  const apiKey = process.env.S2_API_KEY;
  const apiUrl = process.env.S2_API_URL || 'https://api.s2.dev';

  try {
    // Calculate streak
    const lastDate = data.lastPracticeDate ? new Date(data.lastPracticeDate) : new Date();
    const today = new Date();
    const daysDiff = Math.floor((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
    
    let streak = data.streak || 1;
    if (daysDiff === 1) {
      streak += 1; // Consecutive day
    } else if (daysDiff > 1) {
      streak = 1; // Reset streak
    }
    // If same day, keep streak

    const progressData = {
      ...data,
      streak,
      lastPracticeDate: today.toISOString(),
      updatedAt: today.toISOString(),
    };

    await fetch(`${apiUrl}/users/${userId}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(progressData),
    });

    return progressData;
  } catch (error) {
    console.error('S2.dev save error:', error);
    // Return data even if save fails
    return {
      userId,
      ...data,
      updatedAt: new Date().toISOString()
    };
  }
}

