"use client";

import { useEffect, useState } from 'react';
import { getMembers, createMember } from '@/lib/api';

export default function MembersPage() {
  const [members, setMembers] = useState<any[]>([]);
  const [form, setForm] = useState({ first_name: '', last_name: '', email: '', phone: '' });

  const loadMembers = () => getMembers().then(setMembers).catch(console.error);

  useEffect(() => { loadMembers(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createMember(form);
      setForm({ first_name: '', last_name: '', email: '', phone: '' });
      loadMembers();
    } catch (e) {
      console.error(e);
      alert("Failed to create member");
    }
  };

  return (
    <div>
      <div className="page-title">Library Members</div>
      
      <div className="card-grid" style={{ marginBottom: '2rem' }}>
        <div className="glass-card">
          <h2>Register Member</h2>
          <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
            <input placeholder="First Name" value={form.first_name} onChange={e => setForm({...form, first_name: e.target.value})} required />
            <input placeholder="Last Name" value={form.last_name} onChange={e => setForm({...form, last_name: e.target.value})} required />
            <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
            <input placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
            <button type="submit" className="btn">Register</button>
          </form>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Member Since</th>
            </tr>
          </thead>
          <tbody>
            {members.map(m => (
              <tr key={m.id}>
                <td>{m.first_name} {m.last_name}</td>
                <td>{m.email}</td>
                <td>{m.phone}</td>
                <td>{new Date(m.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
