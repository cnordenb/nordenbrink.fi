import type { Send } from "./app.ts";

export type MailConfig = {
  readonly apiKey: string;
  readonly to: string;
  readonly from: string;
};

export function resendMailer(config: MailConfig): Send {
  return async (mail) => {
    const sender = `${mail.name} <${mail.email}>`;
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: config.from,
          to: config.to,
          reply_to: sender,
          subject: `Contact form: ${mail.name}`,
          text: `From: ${sender}\n\n${mail.text}`,
        }),
      });
      if (!response.ok) console.error("Resend refused the message:", response.status, await response.text());
      return response.ok;
    } catch (error) {
      console.error("The message could not be sent:", error);
      return false;
    }
  };
}
