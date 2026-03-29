import { fail } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { gg3Signups } from '$lib/server/db/schema';
import { sendSignupConfirmation } from '$lib/server/email';
import type { Actions } from './$types';
// Note: no Zoho auth token needed — we replicate the same optin form POST the JS widget makes

// Same values the Zoho JS widget (optin.min.js / setupSF) uses when posting
const ZOHO_FORM_IX  = '3z71d6f5b0e51d6f8bfa45a2bf777b6b4030d150fdc6818bfb89523b5c29ea8186';
const ZOHO_LIST_KEY = '1163fba740f234b81';

async function addToZohoCampaigns(email: string, firstName: string): Promise<boolean> {
	try {
		const body = new URLSearchParams({
			CONTACT_EMAIL:  email,
			LISTKEY:        ZOHO_LIST_KEY,
			zc_trackCode:   'ZCFORMVIEW',
			zc_formIx:      ZOHO_FORM_IX,
			...(firstName ? { CONTACT_FIRSTNAME: firstName } : {})
		});
		// form identifier field — dynamic key requires separate append
		body.append(`sf${ZOHO_FORM_IX}`, ZOHO_FORM_IX);

		const res = await fetch('https://publ.maillist-manage.com/weboptin.zc', {
			method: 'POST',
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			body: body.toString()
		});

		// Zoho returns a redirect or HTML on success — a non-500 status is good enough
		return res.ok;
	} catch {
		// Non-fatal — signup is still recorded in the DB
		return false;
	}
}

export const actions: Actions = {
	signup: async ({ request }) => {
		const data = await request.formData();
		const email = (data.get('email') as string)?.trim().toLowerCase();
		const firstName = (data.get('firstName') as string)?.trim() ?? '';

		// ── Validate ──────────────────────────────────────────────
		if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			return fail(400, { error: 'Please enter a valid email address.', email, firstName });
		}

		// ── Duplicate check ───────────────────────────────────────
		const existing = await db
			.select({ id: gg3Signups.id })
			.from(gg3Signups)
			.where(eq(gg3Signups.email, email))
			.limit(1);

		if (existing.length > 0) {
			return fail(409, { alreadySignedUp: true, email, firstName });
		}

		// ── Insert to DB ──────────────────────────────────────────
		await db.insert(gg3Signups).values({
			email,
			firstName: firstName || null,
			zohoSynced: false,
			emailSent: false
		});

		// ── Zoho Campaigns sync (best-effort) ─────────────────────
		const zohoSynced = await addToZohoCampaigns(email, firstName);
		if (zohoSynced) {
			await db
				.update(gg3Signups)
				.set({ zohoSynced: true })
				.where(eq(gg3Signups.email, email));
		}

		// ── Confirmation email (best-effort) ──────────────────────
		let emailSent = false;
		try {
			await sendSignupConfirmation(email, firstName);
			emailSent = true;
		} catch (err) {
			console.error('[signup] confirmation email failed:', err);
		}

		if (emailSent) {
			await db
				.update(gg3Signups)
				.set({ emailSent: true })
				.where(eq(gg3Signups.email, email));
		}

		return { success: true };
	}
};
