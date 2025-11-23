import { NextRequest, NextResponse } from 'next/server';
import { EmotionListing, ApiResponse, PaginatedResponse } from '@/types';

// GET /api/emotions - Get all emotion listings
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '20');
  const emotion = searchParams.get('emotion');
  const minPrice = parseFloat(searchParams.get('minPrice') || '0');
  const maxPrice = parseFloat(searchParams.get('maxPrice') || '1000');
  const verification = searchParams.get('verification');
  const sortBy = searchParams.get('sortBy') || 'trending';

  try {
    // In production, this would query a database
    // For now, we return a mock response structure

    const response: ApiResponse<PaginatedResponse<EmotionListing>> = {
      success: true,
      data: {
        items: [], // Would be populated from database
        total: 0,
        page,
        limit,
        hasMore: false,
      },
      message: 'Listings fetched successfully',
    };

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch listings' },
      { status: 500 }
    );
  }
}

// POST /api/emotions - Create new emotion listing
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const { emotionType, intensity, duration, price, description } = body;

    if (!emotionType || !intensity || !duration || !price) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate emotion type
    const validEmotions = ['calm', 'happy', 'focus', 'energy', 'love', 'peace', 'creative', 'confident'];
    if (!validEmotions.includes(emotionType)) {
      return NextResponse.json(
        { success: false, error: 'Invalid emotion type' },
        { status: 400 }
      );
    }

    // Validate intensity (1-10)
    if (intensity < 1 || intensity > 10) {
      return NextResponse.json(
        { success: false, error: 'Intensity must be between 1 and 10' },
        { status: 400 }
      );
    }

    // In production, this would:
    // 1. Verify user authentication
    // 2. Validate biometric data
    // 3. Create listing in database
    // 4. Index for search

    const response: ApiResponse<{ listingId: string }> = {
      success: true,
      data: {
        listingId: `listing_${Date.now()}`,
      },
      message: 'Listing created successfully',
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create listing' },
      { status: 500 }
    );
  }
}
