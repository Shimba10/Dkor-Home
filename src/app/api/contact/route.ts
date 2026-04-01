import { NextRequest, NextResponse } from 'next/server';

// Mark as dynamic so Next.js never tries to statically pre-render this route
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, project_type, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: 'Name, email and message are required.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('RESEND_API_KEY is not set');
      return NextResponse.json(
        { success: false, message: 'Email service not configured.' },
        { status: 500 }
      );
    }

    // Lazy import so Resend is never instantiated at build time
    const { Resend } = await import('resend');
    const resend = new Resend(apiKey);

    const clientEmail = process.env.CLIENT_EMAIL || 'info@dkorhome.com';

    // Notification email → client inbox
    await resend.emails.send({
      from: "D'KOR HOME Website <onboarding@resend.dev>",
      to: clientEmail,
      replyTo: email,
      subject: `New inquiry from ${name}`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #1a1816;">
          <div style="background: #1a1816; padding: 32px; text-align: center;">
            <p style="color: #d49320; letter-spacing: 0.3em; font-size: 11px; text-transform: uppercase; margin: 0;">
              D'KOR HOME INTERIORS
            </p>
            <h1 style="color: white; font-weight: 300; font-size: 24px; margin: 8px 0 0;">
              New Consultation Request
            </h1>
          </div>
          <div style="padding: 40px 32px; background: #faf8f5; border: 1px solid #e8e4df;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 14px 0; border-bottom: 1px solid #e8e4df; width: 140px;">
                  <span style="font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: #d49320;">Name</span>
                </td>
                <td style="padding: 14px 0; border-bottom: 1px solid #e8e4df; font-size: 15px;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 14px 0; border-bottom: 1px solid #e8e4df;">
                  <span style="font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: #d49320;">Email</span>
                </td>
                <td style="padding: 14px 0; border-bottom: 1px solid #e8e4df; font-size: 15px;">
                  <a href="mailto:${email}" style="color: #d49320;">${email}</a>
                </td>
              </tr>
              ${phone ? `
              <tr>
                <td style="padding: 14px 0; border-bottom: 1px solid #e8e4df;">
                  <span style="font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: #d49320;">Phone</span>
                </td>
                <td style="padding: 14px 0; border-bottom: 1px solid #e8e4df; font-size: 15px;">
                  <a href="tel:${phone}" style="color: #d49320;">${phone}</a>
                </td>
              </tr>` : ''}
              ${project_type ? `
              <tr>
                <td style="padding: 14px 0; border-bottom: 1px solid #e8e4df;">
                  <span style="font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: #d49320;">Project</span>
                </td>
                <td style="padding: 14px 0; border-bottom: 1px solid #e8e4df; font-size: 15px;">${project_type}</td>
              </tr>` : ''}
              <tr>
                <td style="padding: 14px 0;" valign="top">
                  <span style="font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: #d49320;">Message</span>
                </td>
                <td style="padding: 14px 0; font-size: 15px; line-height: 1.6;">
                  ${message.replace(/\n/g, '<br/>')}
                </td>
              </tr>
            </table>
          </div>
          <div style="padding: 24px 32px; text-align: center; background: #f7f3ee;">
            <a href="mailto:${email}"
               style="display: inline-block; padding: 12px 32px; background: #d49320; color: white;
                      text-decoration: none; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase;">
              Reply to ${name}
            </a>
          </div>
          <div style="padding: 20px 32px; text-align: center;">
            <p style="font-size: 11px; color: #b4b0ac;">Sent from your D'KOR HOME website contact form</p>
          </div>
        </div>
      `,
    });

    // Auto-reply → visitor inbox
    await resend.emails.send({
      from: "D'KOR HOME Interiors <onboarding@resend.dev>",
      to: email,
      subject: `We received your inquiry, ${name.split(' ')[0]}`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #1a1816;">
          <div style="background: #1a1816; padding: 32px; text-align: center;">
            <p style="color: #d49320; letter-spacing: 0.3em; font-size: 11px; text-transform: uppercase; margin: 0;">
              D'KOR HOME INTERIORS
            </p>
            <h1 style="color: white; font-weight: 300; font-size: 24px; margin: 8px 0 0;">Thank You</h1>
          </div>
          <div style="padding: 40px 32px; background: #faf8f5; border: 1px solid #e8e4df;">
            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 20px;">Dear ${name.split(' ')[0]},</p>
            <p style="font-size: 15px; line-height: 1.7; color: #605b56;">
              Thank you for reaching out to D'KOR HOME Interiors. We've received your inquiry
              and one of our designers will be in touch within 24 hours.
            </p>
            <p style="font-size: 15px; line-height: 1.7; color: #605b56;">
              In the meantime, feel free to browse our portfolio or call us directly at
              <a href="tel:4693377777" style="color: #d49320;">(469) 337-7777</a>.
            </p>
            <p style="font-size: 15px; line-height: 1.7; margin-top: 32px; color: #605b56;">
              Warmly,<br/>
              <span style="color: #1a1816; font-size: 18px;">The D'KOR HOME Team</span>
            </p>
          </div>
          <div style="padding: 20px 32px; text-align: center;">
            <p style="font-size: 11px; color: #b4b0ac;">
              D'KOR HOME Interiors · Dallas, Texas · (469) 337-7777
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Thank you! A D'KOR HOME designer will be in touch within 24 hours.",
    });

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { success: false, message: 'Something went wrong. Please call us at (469) 337-7777.' },
      { status: 500 }
    );
  }
}
