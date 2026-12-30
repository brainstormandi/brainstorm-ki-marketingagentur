import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import {
    getClientIp,
    isValidOrigin,
    rateLimit,
    sanitize,
    stripHeaderInjection,
    isHoneypotTriggered,
    isTimingValid,
    isDisposableEmail,
    isValidEmail,
    isSpamContent
} from '../../lib/securityUtils';

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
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
        if (!rateLimit(`contact_${ip}`, 4, 60000)) {
            return NextResponse.json(
                { error: 'Zu viele Anfragen. Bitte warte einen kurzen Moment.' },
                { status: 429 }
            );
        }

        const body = await req.json();
        const {
            name: rawName,
            email: rawEmail,
            phone: rawPhone,
            packageInfo: rawPackageInfo,
            message: rawMessage,
            company_fax,
            hp_check,
            loadedAt,
        } = body || {};

        // Silent 200 ONLY for honeypot traps
        if (isHoneypotTriggered(company_fax) || isHoneypotTriggered(hp_check)) {
            console.warn(`[AntiSpam Blocked] Contact honeypot triggered from IP ${ip}`);
            return NextResponse.json({ success: true, message: 'Anfrage erfolgreich gesendet.' }, { status: 200 });
        }

        // Never silently drop fast autofill users: return 400 with friendly retry hint
        if (!isTimingValid(loadedAt, 0.4)) {
            return NextResponse.json(
                { error: 'Bitte sende das Formular kurz erneut ab.' },
                { status: 400 }
            );
        }

        const nameStr = typeof rawName === 'string' ? rawName.trim() : '';
        const emailStr = typeof rawEmail === 'string' ? rawEmail.trim().toLowerCase() : '';
        const phoneStr = typeof rawPhone === 'string' ? rawPhone.trim() : '';
        const packageStr = typeof rawPackageInfo === 'string' ? rawPackageInfo.trim() : '';
        const messageStr = typeof rawMessage === 'string' ? rawMessage.trim() : '';

        if (nameStr.length < 2) {
            return NextResponse.json({ error: 'Bitte gib deinen Namen ein.' }, { status: 400 });
        }

        if (!emailStr || !isValidEmail(emailStr)) {
            return NextResponse.json({ error: 'Bitte gib eine gültige E-Mail-Adresse ein.' }, { status: 400 });
        }

        if (isDisposableEmail(emailStr)) {
            return NextResponse.json(
                { error: 'Bitte verwende eine gültige geschäftliche oder private E-Mail-Adresse.' },
                { status: 400 }
            );
        }

        if (messageStr.length < 5) {
            return NextResponse.json(
                { error: 'Bitte schreib uns kurz, worum es bei deinem Vorhaben geht.' },
                { status: 400 }
            );
        }

        if (
            isSpamContent(nameStr) ||
            isSpamContent(emailStr) ||
            isSpamContent(packageStr) ||
            isSpamContent(messageStr)
        ) {
            return NextResponse.json(
                { error: 'Bitte prüfe deine Eingabe und entferne unerlaubte Inhalte.' },
                { status: 400 }
            );
        }

        if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
            return NextResponse.json(
                { error: 'Der Mail-Versand ist derzeit nicht verfügbar. Bitte ruf kurz an oder schreib per WhatsApp.' },
                { status: 503 }
            );
        }

        const safeName = sanitize(stripHeaderInjection(nameStr, 100), 100);
        const safeEmail = sanitize(emailStr, 254);
        const cleanedPhone = phoneStr.replace(/[^\d+\s()/-]/g, '').trim().slice(0, 40);
        const safePhone = sanitize(stripHeaderInjection(cleanedPhone, 40), 40);
        const safePackage = sanitize(stripHeaderInjection(packageStr, 300), 300);
        const safeMessageHtml = sanitize(messageStr, 2500).replace(/\r?\n/g, '<br>');
        const safePkgShort = safePackage ? ` – ${stripHeaderInjection(packageStr, 60)}` : '';

        const senderFrom = `"${stripHeaderInjection(process.env.SMTP_FROM_NAME || 'BrainStorm KI Werbeagentur', 80)}" <${process.env.SMTP_FROM || 'info@brainstorm-werbeagentur.at'}>`;
        const calendlyUrl = 'https://calendly.com/brainstorm-werbeagentur/15min';

        const agencyMailOptions = {
            from: senderFrom,
            to: 'brainstorm.werbeagentur@gmail.com',
            replyTo: emailStr,
            subject: `📩 Neue Projektanfrage: ${stripHeaderInjection(nameStr, 80)}${safePkgShort}`,
            html: `
                <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; padding: 24px; color: #1C1C1C; max-width: 620px; background: #ffffff; border-radius: 12px; border: 1px solid #e5e7eb;">
                    <div style="border-bottom: 3px solid #F7C429; padding-bottom: 14px; margin-bottom: 20px;">
                        <h2 style="color: #11100E; margin: 0 0 4px 0; font-size: 22px;">Neue Projektanfrage über die Website</h2>
                        <p style="color: #6b7280; margin: 0; font-size: 14px;">Eingegangen über das Kontaktformular auf brainstorm-werbeagentur.at</p>
                    </div>
                    <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                        <tr>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-size: 14px; width: 150px;">Name:</td>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; font-size: 15px; color: #111827;">${safeName}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-size: 14px;">E-Mail:</td>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-size: 15px;"><a href="mailto:${safeEmail}" style="color: #1C1C1C; font-weight: 600;">${safeEmail}</a></td>
                        </tr>
                        ${safePhone ? `
                        <tr>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-size: 14px;">Telefon / WhatsApp:</td>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; font-size: 15px;"><a href="tel:${safePhone.replace(/\s+/g, '')}" style="color: #047857; text-decoration: none;">${safePhone}</a></td>
                        </tr>
                        ` : ''}
                        ${safePackage ? `
                        <tr>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-size: 14px;">Paket / Kalkulation:</td>
                            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; font-size: 15px; color: #11100E;">${safePackage}</td>
                        </tr>
                        ` : ''}
                    </table>
                    <div style="background: #F5EFE6; padding: 16px 18px; border-radius: 10px; border-left: 4px solid #F7C429;">
                        <p style="margin: 0 0 6px 0; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.08em; color: #6b7280;">Nachricht</p>
                        <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #1C1C1C;">${safeMessageHtml}</p>
                    </div>
                    <p style="color: #9ca3af; font-size: 12px; margin-top: 22px; border-top: 1px solid #f3f4f6; padding-top: 12px;">
                        BrainStorm KI Werbeagentur • https://brainstorm-werbeagentur.at
                    </p>
                </div>
            `,
        };

        await transporter.sendMail(agencyMailOptions);

        // Branded confirmation email to prospect (isolated try/catch so bounce never fails lead capture)
        const clientMailOptions = {
            from: senderFrom,
            to: emailStr,
            replyTo: 'info@brainstorm-werbeagentur.at',
            subject: 'Danke für deine Anfrage bei BrainStorm KI Werbeagentur',
            html: `
                <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1C1C1C; padding: 28px; border: 1px solid #e5e7eb; border-radius: 16px; max-width: 600px; background: #ffffff;">
                    <div style="margin-bottom: 22px; border-bottom: 3px solid #F7C429; padding-bottom: 14px;">
                        <h2 style="margin: 0 0 6px 0; color: #11100E; font-size: 24px;">Danke für deine Anfrage, ${safeName}!</h2>
                        <p style="margin: 0; color: #6b7280; font-size: 15px;">Deine Nachricht ist sicher bei Andi Sturm eingegangen.</p>
                    </div>

                    <p style="font-size: 15px; line-height: 1.65; color: #374151; margin: 0 0 18px 0;">
                        Ich melde mich persönlich <strong>innerhalb eines Werktages</strong> bei dir – meist sogar deutlich schneller. Kein Callcenter, kein Verkaufsdruck.
                    </p>

                    <div style="background: #F5EFE6; padding: 18px 20px; border-radius: 12px; margin: 0 0 22px 0; border: 1px solid #e7ded0;">
                        <p style="margin: 0 0 8px 0; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.08em; color: #6b7280;">Zusammenfassung deiner Anfrage</p>
                        ${safePackage ? `<p style="margin: 0 0 8px 0; font-size: 15px; color: #11100E;"><strong>Auswahl:</strong> ${safePackage}</p>` : ''}
                        <p style="margin: 0; font-size: 14.5px; line-height: 1.6; color: #1C1C1C;">${safeMessageHtml}</p>
                    </div>

                    <div style="background: #11100E; color: #F5EFE6; padding: 20px; border-radius: 12px; text-align: center; margin-bottom: 22px;">
                        <p style="margin: 0 0 12px 0; font-size: 15px; color: #F5EFE6;">Willst du dir direkt einen fixen 15-Minuten-Termin sichern?</p>
                        <a href="${calendlyUrl}" style="display: inline-block; background: #F7C429; color: #11100E; padding: 12px 24px; border-radius: 10px; text-decoration: none; font-weight: bold; font-size: 15px;">
                            Jetzt Wunschtermin im Kalender wählen →
                        </a>
                    </div>

                    <p style="font-size: 14.5px; line-height: 1.6; color: #374151; margin: 0;">
                        Bei dringenden Fragen erreichst du mich auch direkt telefonisch oder per WhatsApp unter <a href="tel:+436605203171" style="color: #11100E; font-weight: bold;">+43 660 520 3171</a>.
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
            console.warn('Client Confirmation Mail Error (Contact):', clientErr);
        }

        return NextResponse.json({ success: true, message: 'Anfrage erfolgreich gesendet.' }, { status: 200 });
    } catch (error: unknown) {
        console.error('SMTP Error (Contact):', error);
        return NextResponse.json(
            { error: 'Anfrage konnte derzeit nicht gesendet werden. Bitte ruf kurz an oder versuche es später erneut.' },
            { status: 500 }
        );
    }
}
