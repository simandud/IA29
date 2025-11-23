import { NextRequest, NextResponse } from 'next/server';
import { ApiResponse, EmotionPurchase } from '@/types';

interface RouteParams {
  params: {
    id: string;
  };
}

// POST /api/emotions/[id]/purchase - Purchase an emotion listing
export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = params;
    const body = await request.json();

    const { buyerWallet, transactionSignature } = body;

    if (!buyerWallet || !transactionSignature) {
      return NextResponse.json(
        { success: false, error: 'Missing wallet or transaction signature' },
        { status: 400 }
      );
    }

    // In production, this would:
    // 1. Verify the Solana transaction on-chain
    // 2. Check listing availability (slots > 0)
    // 3. Verify payment amount matches listing price
    // 4. Create purchase record
    // 5. Decrement available slots
    // 6. Transfer funds (minus platform fee)
    // 7. Emit events for real-time updates

    const mockPurchase: Partial<EmotionPurchase> = {
      id: `purchase_${Date.now()}`,
      listingId: id,
      buyerId: buyerWallet,
      transactionHash: transactionSignature,
      purchasedAt: new Date(),
      status: 'active',
    };

    const response: ApiResponse<typeof mockPurchase> = {
      success: true,
      data: mockPurchase,
      message: 'Emotion purchased successfully! Enjoy your emotional state.',
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to process purchase' },
      { status: 500 }
    );
  }
}
