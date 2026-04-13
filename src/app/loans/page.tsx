"use client";

import { useEffect, useState } from 'react';
import { getBooks, getMembers, borrowBook, returnBook } from '@/lib/api';

export default function LoansPage() {
  const [books, setBooks] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [form, setForm] = useState({ book_id: '', member_id: '', days: 14 });

  const loadData = () => {
    getBooks().then(setBooks).catch(console.error);
    getMembers().then(setMembers).catch(console.error);
  };

  useEffect(() => { loadData(); }, []);

  const handleBorrow = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.book_id || !form.member_id) return alert("Select book and member");
    try {
      await borrowBook(form);
      alert("Book borrowed successfully!");
      setForm({ ...form, book_id: '', member_id: '' });
      loadData();
    } catch (e: any) {
      alert("Failed to borrow: " + e.message);
    }
  };

  const handleReturn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.book_id || !form.member_id) return alert("Select book and member");
    try {
      await returnBook({ book_id: form.book_id, member_id: form.member_id });
      alert("Book returned successfully!");
      setForm({ ...form, book_id: '', member_id: '' });
      loadData();
    } catch (e: any) {
      alert("Failed to return: " + e.message);
    }
  };

  return (
    <div>
      <div className="page-title">Manage Loans</div>
      
      <div className="card-grid">
        <div className="glass-card">
          <h2>Borrow or Return</h2>
          <form style={{ marginTop: '1rem' }}>
            <select value={form.book_id} onChange={e => setForm({...form, book_id: e.target.value})} required>
              <option value="">Select a Book</option>
              {books.map(b => (
                <option key={b.id} value={b.id}>{b.title} ({b.available_copies} avail)</option>
              ))}
            </select>
            
            <select value={form.member_id} onChange={e => setForm({...form, member_id: e.target.value})} required>
              <option value="">Select a Member</option>
              {members.map(m => (
                <option key={m.id} value={m.id}>{m.first_name} {m.last_name}</option>
              ))}
            </select>
            
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button onClick={handleBorrow} className="btn" type="button">Borrow Book</button>
              <button onClick={handleReturn} className="btn btn-secondary" type="button">Return Book</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
