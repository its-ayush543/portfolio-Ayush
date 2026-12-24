"use client";

import { Button } from "@astryxdesign/core/Button";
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
    <Button size="lg" label={message} className="min-w-40" onClick={copy}>
      <span aria-live="polite">{message}</span>
    </Button>
  );
}
