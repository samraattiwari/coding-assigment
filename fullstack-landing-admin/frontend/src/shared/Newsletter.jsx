import React, { useState } from 'react';

export default function Newsletter({ onSubscribe }) {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (!email) return alert('Enter an email');
    setBusy(true);
    try {
      await onSubscribe({ email });
      alert('Subscribed — thank you!');
      setEmail('');
    } catch (err) {
      console.error(err);
      alert('Error subscribing.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="form-card">
      <h3>Newsletter</h3>
      <form onSubmit={submit}>
        <input placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} />
        <button type="submit" disabled={busy}>{busy ? '...' : 'Subscribe'}</button>
      </form>
    </div>
  );
}
