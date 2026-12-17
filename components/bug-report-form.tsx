"use client";

import { useState } from "react";
import { botTrapField, bugReportLimits } from "@/lib/bug-report";

const fieldStyle =
  "mt-2 block w-full rounded-lg border border-line bg-panel px-4 py-3 text-ink transition-colors focus:border-gold";

type SendState = "idle" | "sending" | "sent";

export function BugReportForm({ buttonClassName }: { buttonClassName: string }) {
  const [sendState, setSendState] = useState<SendState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function sendReport(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const report = Object.fromEntries(new FormData(event.currentTarget));
    setSendState("sending");
    setErrorMessage("");
    try {
      const response = await fetch("/api/bug-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(report),
      });
      if (response.ok) {
        setSendState("sent");
        return;
      }
      const { message } = await response.json();
      setErrorMessage(message);
    } catch {
      setErrorMessage("Your report wasn't sent. Check your connection and try again.");
    }
    setSendState("idle");
  }

  if (sendState === "sent") {
    return (
      <p role="status" className="mt-6 max-w-xl rounded-lg border border-line bg-panel p-5">
        Your report has been sent. Thank you!
      </p>
    );
  }

  return (
    <form onSubmit={sendReport} className="relative mt-6 grid max-w-xl gap-5">
      <label>
        What happened?
        <textarea
          name="description"
          required
          rows={4}
          maxLength={bugReportLimits.description}
          className={fieldStyle}
        />
      </label>
      <label>
        Steps to make the bug appear <span className="text-muted">(optional)</span>
        <textarea name="steps" rows={3} maxLength={bugReportLimits.steps} className={fieldStyle} />
      </label>
      <label>
        PC model and graphics card <span className="text-muted">(optional)</span>
        <input name="device" maxLength={bugReportLimits.device} className={fieldStyle} />
      </label>
      <label>
        Your email, so we can reply <span className="text-muted">(optional)</span>
        <input
          name="replyEmail"
          type="email"
          autoComplete="email"
          maxLength={bugReportLimits.replyEmail}
          className={fieldStyle}
        />
      </label>
      <div className="sr-only" aria-hidden>
        <input name={botTrapField} tabIndex={-1} autoComplete="off" />
      </div>
      {errorMessage && (
        <p role="alert" className="text-gold">
          {errorMessage}
        </p>
      )}
      <button
        type="submit"
        disabled={sendState === "sending"}
        className={`${buttonClassName} justify-self-start disabled:opacity-60`}
      >
        {sendState === "sending" ? "Sending…" : "Send report"}
      </button>
    </form>
  );
}
