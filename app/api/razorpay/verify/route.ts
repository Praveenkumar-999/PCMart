import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: 'Order ID, Payment ID, and Signature are required' },
        { status: 400 }
      );
    }

    // If order is mock, verify automatically
    if (razorpay_order_id.startsWith('order_mock_')) {
      return NextResponse.json({ status: 'success', message: 'Mock payment verified successfully' });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return NextResponse.json({ error: 'Razorpay secret key is not configured' }, { status: 500 });
    }

    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSignature === razorpay_signature) {
      return NextResponse.json({ status: 'success', message: 'Payment verified successfully' });
    } else {
      return NextResponse.json({ status: 'failure', message: 'Invalid payment signature' }, { status: 400 });
    }
  } catch (error: any) {
    console.error('Error verifying Razorpay signature:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to verify signature' },
      { status: 500 }
    );
  }
}
