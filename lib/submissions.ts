/**
 * Where form submissions go.
 *
 * Today they are written to the server log. In production the phone number
 * and email are partly hidden, because those logs are stored and visible to
 * the hosting team. Local development logs the full values so you can test.
 *
 * TODO(database): replace ConsoleSubmissionStore with Supabase or Neon
 * Postgres. Keep this interface so the API routes do not change. Never log
 * or return a stored row from a public endpoint.
 */

export type ContactSubmission = {
  name: string;
  phone: string;
  email?: string;
  message: string;
  createdAt: string;
};

export interface SubmissionStore {
  saveContact(entry: ContactSubmission): Promise<void>;
}

function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 4) return "***";
  return `${digits.slice(0, 3)} ***${digits.slice(-2)}`;
}

function maskEmail(email: string): string {
  const [user, domain] = email.split("@");
  if (!user || !domain) return "***";
  return `${user.slice(0, 1)}***@${domain}`;
}

function forLog(entry: ContactSubmission): ContactSubmission {
  if (process.env.NODE_ENV !== "production") return entry;
  return {
    ...entry,
    phone: maskPhone(entry.phone),
    email: entry.email ? maskEmail(entry.email) : undefined,
  };
}

class ConsoleSubmissionStore implements SubmissionStore {
  async saveContact(entry: ContactSubmission): Promise<void> {
    console.log("[contact]", JSON.stringify(forLog(entry)));
  }
}

export const submissions: SubmissionStore = new ConsoleSubmissionStore();
