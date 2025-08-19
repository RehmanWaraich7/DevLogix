"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);
    setError(null);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Subscription failed");
      }
      setFeedback("Thanks! You’re on the list.");
      setEmail("");
    } catch (err: any) {
      setError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto animate-scale-in"
      onSubmit={onSubmit}
    >
      <Input
        type="email"
        placeholder="Enter your email"
        className="flex-1 glass-effect border-primary/20 focus:border-primary"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Button
        type="submit"
        className="sm:w-auto btn-glow"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Subscribing..." : "Subscribe"}
      </Button>
      {(feedback || error) && (
        <div className="sm:col-span-2 text-center text-sm">
          {feedback && (
            <p className="text-green-600 dark:text-green-400">{feedback}</p>
          )}
          {error && <p className="text-red-600 dark:text-red-400">{error}</p>}
        </div>
      )}
    </form>
  );
}
