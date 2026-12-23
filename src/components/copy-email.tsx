"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("Copy email");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      setMessage("Couldn’t copy");
    }
    setTimeout(() => setMessage("Copy email"), 2500);
  };

  return (
    <button type="button" className="btn-quiet min-w-36" onClick={copy}>
      <span aria-live="polite">{message}</span>
    </button>
  );
}
