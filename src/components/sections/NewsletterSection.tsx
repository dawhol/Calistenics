// src/components/sections/NewsletterSection.tsx
'use client';

import { useState } from 'react';

type NewsletterSectionProps = {
  onNewsletterSubmit: (e: React.FormEvent) => void;
  email: string;
  setEmail: (email: string) => void;
  showSuccess: boolean;
};

export default function NewsletterSection({ 
  onNewsletterSubmit, 
  email, 
  setEmail, 
  showSuccess 
}: NewsletterSectionProps) {

  return (
    <div className="bg-zinc-900 rounded-3xl p-12 text-center">
      <h3 className="text-3xl font-bold mb-3">Stay Updated</h3>
      <p className="text-zinc-400 mb-8 max-w-md mx-auto">
        Get weekly tips, new workout programs, and progress advice directly to your inbox.
      </p>
      
      <div className="max-w-md mx-auto">
        <form onSubmit={onNewsletterSubmit} className="flex gap-3">
          <input 
            type="email" 
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-zinc-800 border border-zinc-700 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-emerald-500"
            required
          />
          <button 
            type="submit"
            className="bg-emerald-500 hover:bg-emerald-600 text-black font-semibold px-10 py-4 rounded-2xl transition-all active:scale-95 whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>
      </div>

      {showSuccess && (
        <p className="text-emerald-400 mt-6 font-medium">
          ✓ Thank you! You've been subscribed successfully.
        </p>
      )}

      <p className="text-xs text-zinc-500 mt-4">We respect your inbox. Unsubscribe anytime.</p>
    </div>
  );
}