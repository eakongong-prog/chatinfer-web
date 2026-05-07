/**
 * Notification utility for Contact API submissions.
 * Uses Resend to send email notifications to the team.
 * Email failures are silently logged — they never block the user's submission.
 */

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const CONTACT_NOTIFY_TO = process.env.CONTACT_NOTIFY_TO;
const CONTACT_NOTIFY_FROM = process.env.CONTACT_NOTIFY_FROM || "ChatInfer <noreply@chatinfer.com>";

export interface SubmissionData {
  name: string;
  email: string;
  company?: string;
  role?: string;
  useCase: string;
  message?: string;
  intent: string;
  ip?: string;
  userAgent?: string;
}

const intentLabels: Record<string, string> = {
  waitlist: "New ChatInfer Waitlist Submission",
  access: "New ChatInfer Access Request",
  demo: "New ChatInfer Demo Request",
  sales: "New ChatInfer Sales Inquiry",
};

function getSubject(intent: string): string {
  return intentLabels[intent] || "New ChatInfer Contact Submission";
}

function buildEmailHtml(data: SubmissionData): string {
  const rows = [
    { label: "Name", value: data.name },
    { label: "Email", value: data.email },
    { label: "Company", value: data.company || "—" },
    { label: "Role", value: data.role || "—" },
    { label: "Use Case", value: data.useCase },
    { label: "Intent", value: data.intent },
    { label: "Message", value: data.message || "—" },
    { label: "Submitted At", value: new Date().toISOString() },
    { label: "IP", value: data.ip || "—" },
    { label: "User Agent", value: data.userAgent || "—" },
  ];

  const rowsHtml = rows
    .map(
      (r) =>
        `<tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #1e293b; white-space: nowrap; vertical-align: top;">${r.label}</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; color: #475569;">${r.value}</td>
        </tr>`,
    )
    .join("");

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: #0f172a; padding: 24px; border-radius: 12px 12px 0 0;">
        <h1 style="color: #fff; margin: 0; font-size: 20px;">${getSubject(data.intent)}</h1>
      </div>
      <div style="background: #fff; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px; padding: 24px;">
        <table style="width: 100%; border-collapse: collapse;">
          ${rowsHtml}
        </table>
      </div>
    </div>
  `;
}

/**
 * Send a notification email for a new contact submission.
 * This function never throws — errors are logged to console.error only.
 */
export async function sendNotification(data: SubmissionData): Promise<void> {
  if (!RESEND_API_KEY || !CONTACT_NOTIFY_TO) {
    console.warn(
      "[notify] Missing RESEND_API_KEY or CONTACT_NOTIFY_TO. Skipping notification.",
    );
    return;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_NOTIFY_FROM,
        to: [CONTACT_NOTIFY_TO],
        subject: getSubject(data.intent),
        html: buildEmailHtml(data),
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(
        `[notify] Resend API error (${response.status}):`,
        errorBody,
      );
    } else {
      console.log("[notify] Notification sent successfully.");
    }
  } catch (err) {
    console.error("[notify] Failed to send notification:", err);
  }
}
