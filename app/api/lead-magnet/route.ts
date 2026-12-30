import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import {
    getClientIp,
    isValidOrigin,
    rateLimit,
    sanitize,
    sanitizeHttpUrl,
    stripHeaderInjection,
    isHoneypotTriggered,
    isTimingValid,
    isDisposableEmail,
    isValidEmail,
    isSpamContent
} from '../../lib/securityUtils';

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
    tls: {
        rejectUnauthorized: process.env.NODE_ENV === 'development' ? false : true
    }
});

export async function POST(req: Request) {
    if (req.method !== 'POST') {
        return NextResponse.json({ error: 'Method Not Allowed' }, { status: 405 });
    }

    if (!isValidOrigin(req)) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    try {
        const ip = getClientIp(req);
        if (!rateLimit(`lead_${ip}`, 3, 60000)) {
            return NextResponse.json({ error: 'Zu viele Anfragen. Bitte warte einen Moment.' }, { status: 429 });
        }

        const body = await req.json();
        const {
            targetUrl: rawUrl,
            clientEmail: rawEmail,
            clientPhone: rawPhone,
            company_fax,
            hp_check,
            loadedAt,
        } = body || {};

        // 1. INVISIBLE DEFENSE: Honeypot trap check (silent 200 ONLY for honeypots)
        if (isHoneypotTriggered(company_fax) || isHoneypotTriggered(hp_check)) {
            console.warn(`[AntiSpam Blocked] Honeypot triggered from IP ${ip}`);
            return NextResponse.json({ success: true, message: 'Lead sent successfully' }, { status: 200 });
        }

        // 2. Timing check: never silently drop fast autofill users
        if (!isTimingValid(loadedAt, 0.4)) {
            return NextResponse.json({ error: 'Bitte sende das Formular kurz erneut ab.' }, { status: 400 });
        }

        const rawUrlStr = typeof rawUrl === 'string' ? rawUrl.trim() : '';
        const rawEmailStr = typeof rawEmail === 'string' ? rawEmail.trim().toLowerCase() : '';
        const rawPhoneStr = typeof rawPhone === 'string' ? rawPhone.trim() : '';

        if (!rawEmailStr) {
            return NextResponse.json({ error: 'Bitte gib deine E-Mail-Adresse ein.' }, { status: 400 });
        }

        // 3. Strict email structure check
        if (!isValidEmail(rawEmailStr)) {
            return NextResponse.json({ error: 'Bitte gib eine gültige E-Mail-Adresse ein.' }, { status: 400 });
        }

        // 4. Disposable / Burner email domains
        if (isDisposableEmail(rawEmailStr)) {
            return NextResponse.json({ error: 'Bitte verwende eine gültige geschäftliche oder private E-Mail-Adresse.' }, { status: 400 });
        }

        // 5. Spam keywords & code patterns
        if (isSpamContent(rawUrlStr) || isSpamContent(rawEmailStr) || isSpamContent(rawPhoneStr)) {
            return NextResponse.json({ error: 'Bitte prüfe deine Eingabe.' }, { status: 400 });
        }

        // 6. Optional HTTP/HTTPS URL validation & normalization
        let validatedUrl: string | null = null;
        if (rawUrlStr) {
            validatedUrl = sanitizeHttpUrl(rawUrlStr);
            if (!validatedUrl) {
                return NextResponse.json(
                    { error: 'Bitte gib eine gültige Webseiten-URL ein (z. B. meine-seite.at) – oder lass das Feld leer.' },
                    { status: 400 }
                );
            }
        }

        const safeUrlDisplay = validatedUrl ? sanitize(validatedUrl, 300) : 'Noch keine Website vorhanden (Neustart)';
        const safeSubjectUrl = validatedUrl ? stripHeaderInjection(validatedUrl, 120) : 'Neustart (ohne Website)';
        const safeEmail = sanitize(rawEmailStr, 254);
        const cleanedPhone = rawPhoneStr.replace(/[^\d+\s()/-]/g, '').trim().slice(0, 40);
        const safePhone = sanitize(stripHeaderInjection(cleanedPhone, 40), 40);

        const senderFrom = `"${stripHeaderInjection(process.env.SMTP_FROM_NAME || 'BrainStorm KI Werbeagentur', 80)}" <${process.env.SMTP_FROM || 'info@brainstorm-werbeagentur.at'}>`;
        const calendlyUrl = 'https://calendly.com/brainstorm-werbeagentur/15min';

        const agencyMailOptions = {
            from: senderFrom,
            to: 'brainstorm.werbeagentur@gmail.com',
            replyTo: rawEmailStr,
            subject: `🔥 Neuer Website-Check Lead: ${safeSubjectUrl}`,
            html: `
                <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; padding: 24px; color: #1C1C1C; max-width: 600px; background: #ffffff; border-radius: 12px; border: 1px solid #e5e7eb;">
                    <div style="border-bottom: 3px solid #F7C429; padding-bottom: 12px; margin-bottom: 18px;">
                        <h2 style="color: #111827; margin: 0;">Neue Anfrage für Website- &amp; KI-Check</h2>
                    </div>
                    <p style="font-size: 15px; color: #374151;">Ein Interessent hat soeben einen kostenlosen Website- &amp; KI-Check angefordert.</p>
                    <table style="width: 100%; border-collapse: collapse; margin: 18px 0;">
                        <tr>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-size: 14px; width: 160px;">Webseite:</td>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-size: 15px; font-weight: bold;">
                                ${validatedUrl ? `<a href="${safeUrlDisplay}" style="color: #11100E;">${safeUrlDisplay}</a>` : safeUrlDisplay}
                            </td>
                        </tr>
                        <tr>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-size: 14px;">E-Mail:</td>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-size: 15px;"><a href="mailto:${safeEmail}" style="color: #11100E; font-weight: 600;">${safeEmail}</a></td>
                        </tr>
                        ${safePhone ? `
                        <tr>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-size: 14px;">Telefon / WhatsApp:</td>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-size: 15px; font-weight: bold;"><a href="tel:${safePhone.replace(/\s+/g, '')}" style="color: #047857; text-decoration: none;">${safePhone}</a></td>
                        </tr>
                        ` : ''}
                    </table>
                    <hr style="border: 1px solid #eee; margin: 20px 0;">
                    <p style="color: #6b7280; font-size: 12px;">Generiert über das Lead-Magnet Formular auf https://brainstorm-werbeagentur.at.</p>
                </div>
            `,
        };

        await transporter.sendMail(agencyMailOptions);

        // Branded automatic confirmation email to prospect (isolated try/catch)
        const clientMailOptions = {
            from: senderFrom,
            to: rawEmailStr,
            replyTo: 'info@brainstorm-werbeagentur.at',
            subject: 'Bestätigung: Dein kostenloser Webseiten- & KI-Check bei BrainStorm',
            html: `
                <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1C1C1C; padding: 28px; border: 1px solid #e5e7eb; border-radius: 16px; max-width: 600px; background: #ffffff;">
                    <div style="margin-bottom: 22px; border-bottom: 3px solid #F7C429; padding-bottom: 14px;">
                        <h2 style="margin: 0 0 6px 0; color: #11100E; font-size: 24px;">Dein kostenloser Check ist gestartet!</h2>
                        <p style="margin: 0; color: #6b7280; font-size: 15px;">Ich schaue mir deinen Auftritt persönlich innerhalb von 24 Stunden an.</p>
                    </div>

                    <p style="font-size: 15px; line-height: 1.65; color: #374151; margin: 0 0 16px 0;">
                        Hallo! Vielen Dank für deine Anfrage für den kostenlosen Webseiten- &amp; KI-Check${validatedUrl ? ` für <strong>${safeUrlDisplay}</strong>` : ' (Neustart / noch keine Website vorhanden)'}.
                    </p>

                    <div style="background: #F5EFE6; padding: 18px 20px; border-radius: 12px; margin: 0 0 22px 0; border: 1px solid #e7ded0;">
                        <p style="margin: 0 0 10px 0; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.08em; color: #6b7280;">Diese 3 Bereiche prüfe ich persönlich für dich</p>
                        <ul style="margin: 0; padding-left: 20px; font-size: 14.5px; line-height: 1.7; color: #1C1C1C;">
                            <li><strong>Ladezeit &amp; Mobil-Check:</strong> Wo Besucher am Smartphone abspringen</li>
                            <li><strong>Google &amp; KI-Suche (GEO):</strong> Ob du bei Google, ChatGPT &amp; Google AI gefunden wirst</li>
                            <li><strong>Conversion &amp; Anfragen:</strong> Welche 3 schnellen Hebel sofort mehr Kunden bringen</li>
                        </ul>
                    </div>

                    <div style="background: #11100E; color: #F5EFE6; padding: 20px; border-radius: 12px; text-align: center; margin-bottom: 22px;">
                        <p style="margin: 0 0 12px 0; font-size: 15px; color: #F5EFE6;">Willst du die Ergebnisse direkt gemeinsam in 15 Minuten durchgehen?</p>
                        <a href="${calendlyUrl}" style="display: inline-block; background: #F7C429; color: #11100E; padding: 12px 24px; border-radius: 10px; text-decoration: none; font-weight: bold; font-size: 15px;">
                            Jetzt Wunschtermin im Kalender sichern →
                        </a>
                    </div>

                    <p style="font-size: 14.5px; line-height: 1.6; color: #374151; margin: 0;">
                        Schnelle Rückfrage? Ruf mich gerne direkt an oder schreib mir per WhatsApp: <a href="tel:+436605203171" style="color: #11100E; font-weight: bold;">+43 660 520 3171</a>.
                    </p>

                    <div style="margin-top: 24px; padding-top: 14px; border-top: 1px solid #f3f4f6;">
                        <p style="font-size: 15px; margin: 0; color: #11100E; font-weight: 600;">Beste Grüße, Andi Sturm</p>
                        <p style="font-size: 13px; color: #6b7280; margin: 4px 0 0 0;">BrainStorm KI Werbeagentur • Am Ziegelfeld 8, 3353 Seitenstetten • <a href="https://brainstorm-werbeagentur.at" style="color: #6b7280;">https://brainstorm-werbeagentur.at</a></p>
                    </div>
                </div>
            `,
        };

        try {
            await transporter.sendMail(clientMailOptions);
        } catch (clientErr) {
            console.warn('Client Confirmation Mail Error (Lead Magnet):', clientErr);
        }

        return NextResponse.json({ success: true, message: 'Lead sent successfully' }, { status: 200 });
    } catch (error: unknown) {
        console.error('SMTP Error (Lead Magnet):', error);
        return NextResponse.json({
            error: 'Anfrage konnte derzeit nicht gesendet werden. Bitte versuche es später erneut.'
        }, { status: 500 });
    }
}
