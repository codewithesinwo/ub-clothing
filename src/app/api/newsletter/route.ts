import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Initialize with the API key from environment variables
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const data = await resend.emails.send({
      from: 'DRAYVN <updates@drayvn.com>', // Replace with your verified Resend domain
      to: [email],
      subject: 'Welcome to the Movement | DRAYVN',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #0F0F12; color: #F5F5F7; padding: 40px; border-radius: 8px;">
          <h1 style="color: #fff; font-size: 24px; text-transform: uppercase; letter-spacing: 2px;">DRAYVN</h1>
          <h2 style="color: #fff; margin-top: 30px;">Welcome to the Movement.</h2>
          <p style="color: #A1A1AA; line-height: 1.6; font-size: 16px;">
            Thank you for subscribing to the DRAYVN newsletter. You're now on the list to be the first to know about our latest premium techwear drops, exclusive offers, and behind-the-scenes content.
          </p>
          <div style="margin: 40px 0; border-top: 1px solid #333; padding-top: 20px;">
            <p style="color: #fff; font-weight: bold;">Enjoy early access and exclusive deals.</p>
          </div>
          <p style="color: #A1A1AA; font-size: 14px;">
            Engineered for the future. Built for those who move with purpose.
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error) {
    console.error('Error sending newsletter email:', error);
    return NextResponse.json(
      { error: 'Internal server error while sending email' },
      { status: 500 }
    );
  }
}
