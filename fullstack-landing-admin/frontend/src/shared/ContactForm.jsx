import React, { useState } from 'react';

export default function ContactForm({ onSubmit }) {
  const [form, setForm] = useState({ fullName: '', email: '', mobile: '', city: '' });
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(form);
      alert('Thanks — message received');
      setForm({ fullName: '', email: '', mobile: '', city: '' });
    } catch (err) {
      console.error(err);
      alert('Error submitting contact');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="form-card">
      <h3>Contact Us</h3>
      <form onSubmit={submit}>
        <input required placeholder="Full name" value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} />
        <input required type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <input placeholder="Mobile" value={form.mobile} onChange={e => setForm({...form, mobile: e.target.value})} />
        <input placeholder="City" value={form.city} onChange={e => setForm({...form, city: e.target.value})} />
        <button type="submit" disabled={loading}>{loading ? 'Sending...' : 'Submit'}</button>
      </form>
    </div>
  );
}
