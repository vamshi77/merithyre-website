import { site } from "@/content/site";

/**
 * Sends a website lead (contact form or pop-up) to Zoho CRM as a Lead, through the
 * Web-to-Lead form set up in Zoho (site.zohoWebToLead). Zoho's form endpoint does not
 * answer cross-site requests, so the post is fire-and-forget ("no-cors"): the browser
 * delivers it but can't read Zoho's reply. NEXT_PUBLIC_CONTACT_ENDPOINT, if set, also
 * receives the lead as JSON (e.g. a webhook). With neither configured, nothing is sent.
 */
export type Lead = {
  name: string;
  email: string;
  company: string;
  phone?: string;
  topic?: string;
  message?: string;
  /** Where on the site it came from: "popup" or "contact-form". */
  source: "popup" | "contact-form";
  page: string;
};

const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

const sourceLabel: Record<Lead["source"], string> = {
  popup: "Website pop-up",
  "contact-form": "Website contact form",
};

function zohoBody(lead: Lead) {
  const { fields, hidden } = site.zohoWebToLead;
  // Zoho needs a Last Name; one-word names go there.
  const parts = lead.name.trim().split(/\s+/);
  const last = parts.pop() ?? "";
  const first = parts.join(" ");
  const notes = [
    `Source: ${sourceLabel[lead.source]} (${lead.page})`,
    lead.topic && `Topic: ${lead.topic}`,
    lead.message && `Message: ${lead.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  const body = new URLSearchParams(hidden);
  const set = (field: string, value?: string) => field && value && body.set(field, value);
  set(fields.firstName, first);
  set(fields.lastName, last);
  set(fields.email, lead.email.trim());
  set(fields.company, lead.company.trim());
  set(fields.phone, lead.phone?.trim());
  set(fields.description, notes);
  set(fields.leadSource, sourceLabel[lead.source]);
  return body;
}

export async function sendLead(lead: Lead) {
  const jobs: Promise<unknown>[] = [];
  const { action } = site.zohoWebToLead;
  if (action) {
    jobs.push(fetch(action, { method: "POST", mode: "no-cors", body: zohoBody(lead) }));
  }
  if (ENDPOINT) {
    jobs.push(
      fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(lead),
      }).then((res) => {
        if (!res.ok) throw new Error(String(res.status));
      }),
    );
  }
  if (!jobs.length) {
    // Not connected yet: behave as sent so the form can be previewed.
    await new Promise((r) => setTimeout(r, 600));
    return;
  }
  await Promise.all(jobs);
}
