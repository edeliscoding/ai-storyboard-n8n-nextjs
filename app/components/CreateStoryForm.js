'use client';
import { useState } from 'react';

export default function CreateStoryForm({ onCreated, user }) {
  const [title, setTitle] = useState('');
  const [prompt, setPrompt] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title || !prompt) return;

    setSubmitting(true);

    // send payload to n8n webhook
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-n8n-webhook-secret': process.env.NEXT_PUBLIC_N8N_WEBHOOK_SECRET || ''
        },
        body: JSON.stringify({
          title,
          prompt,
          author_email: user?.primaryEmailAddress?.emailAddress || user?.emailAddresses?.[0]?.emailAddress
        })
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || 'n8n webhook returned error');
      }

      // success: clear form, refresh list
      setTitle('');
      setPrompt('');
      if (onCreated) onCreated();
      alert('Story request submitted. The story will appear when n8n finishes.');
    } catch (err) {
      console.error(err);
      alert('Failed to submit: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white rounded border">
      <div className="mb-2">
        <label className="block text-sm font-medium">Title</label>
        <input value={title} onChange={e => setTitle(e.target.value)} className="w-full p-2 border rounded" />
      </div>

      <div className="mb-2">
        <label className="block text-sm font-medium">Prompt / Story Brief</label>
        <textarea value={prompt} onChange={e => setPrompt(e.target.value)} rows="4" className="w-full p-2 border rounded"></textarea>
      </div>

      <div>
        <button type="submit" disabled={submitting} className="px-4 py-2 bg-blue-600 text-white rounded">
          {submitting ? 'Submitting...' : 'Create Story'}
        </button>
      </div>
    </form>
  );
}
