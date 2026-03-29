import nodemailer from 'nodemailer';
import { env } from '$env/dynamic/private';

function createTransporter() {
	return nodemailer.createTransport({
		host: env.SMTP_HOST ?? 'smtp.zoho.com',
		port: Number(env.SMTP_PORT ?? 465),
		secure: true,
		auth: {
			user: env.SMTP_USER,
			pass: env.SMTP_PASS
		}
	});
}

export async function sendSignupConfirmation(email: string, firstName: string) {
	const transporter = createTransporter();

	await transporter.sendMail({
		from: `"Empowered To Overcome" <${env.SMTP_USER}>`,
		to: email,
		subject: '🙏 You\'re in — Give God 30 Starts Now',
		html: `
      <div style="font-family:Georgia,serif; max-width:560px; margin:0 auto; color:#0f1b35;">
        <div style="background:#0f1b35; padding:32px 24px; text-align:center;">
          <h1 style="color:#c9a84c; font-size:28px; margin:0; letter-spacing:0.02em;">
            Give God 30
          </h1>
          <p style="color:#e2e8f0; margin:8px 0 0; font-size:14px; letter-spacing:0.1em; text-transform:uppercase;">
            A Complete Surrender
          </p>
        </div>

        <div style="padding:36px 24px;">
          <p style="font-size:18px; margin:0 0 16px;">
            Hi${firstName ? ` ${firstName}` : ''},
          </p>
          <p style="font-size:15px; line-height:1.7; color:#334155; margin:0 0 16px;">
            Thank you for signing up for the <strong>Give God 30 Challenge</strong>!
            We are so excited to walk alongside you on this 30-day journey of complete
            surrender to God.
          </p>
          <p style="font-size:15px; line-height:1.7; color:#334155; margin:0 0 16px;">
            Over the next 30 days, you will be guided through daily prayer, worship,
            fasting, repentance, and time in God's Word. Get ready for Him to move
            powerfully in your heart, mind, and life.
          </p>
          <p style="font-size:15px; line-height:1.7; color:#334155; margin:0 0 24px;">
            Keep an eye on your inbox — your first daily devotional is on its way.
          </p>

          <div style="background:#fdf6e3; border-left:4px solid #c9a84c; padding:16px 20px; border-radius:4px;">
            <p style="margin:0; font-size:14px; color:#0f1b35; font-style:italic; line-height:1.6;">
              "Commit your way to the Lord; trust in him, and he will act."
              — Psalm 37:5
            </p>
          </div>
        </div>

        <div style="padding:20px 24px; border-top:1px solid #e2e8f0; text-align:center;">
          <p style="font-size:12px; color:#94a3b8; margin:0 0 6px;">
            Empowered To Overcome &nbsp;·&nbsp; Christi Pride
          </p>
          <p style="font-size:11px; color:#cbd5e1; margin:0;">
            You're receiving this because you signed up at givegod30.com.
            You can unsubscribe at any time.
          </p>
        </div>
      </div>
    `
	});
}
