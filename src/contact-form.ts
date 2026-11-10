import { field } from "./fields.ts";

const thanks = "Thanks, your message has been sent.";
const offline = "The message could not be sent. Please check the connection and try again.";

function say(status: HTMLElement, text: string, ok: boolean): void {
  status.textContent = text;
  status.className = `status ${ok ? "is-ok" : "is-error"}`;
}

async function errorOf(response: Response): Promise<string> {
  const error = field(await response.json().catch(() => null), "error");
  return typeof error === "string" ? error : offline;
}

async function submit(form: HTMLFormElement, status: HTMLElement, button: HTMLButtonElement): Promise<void> {
  status.textContent = "";
  if (!form.reportValidity()) return;
  button.disabled = true;
  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    if (response.ok) form.reset();
    say(status, response.ok ? thanks : await errorOf(response), response.ok);
  } catch {
    say(status, offline, false);
  } finally {
    button.disabled = false;
  }
}

const form = document.querySelector<HTMLFormElement>("#contact-form");
const status = document.querySelector<HTMLElement>("#form-status");
const button = form?.querySelector<HTMLButtonElement>("button[type=submit]");
if (form && status && button) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    void submit(form, status, button);
  });
}
