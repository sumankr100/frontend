"use client";

import { useEffect, useState } from 'react';
import { getBooks, createBook } from '@/lib/api';

export default function BooksPage() {
  const [books, setBooks] = useState<any[]>([]);
  const [form, setForm] = useState({ title: '', author: '', isbn: '', total_copies: 1 });

  const loadBooks = () => getBooks().then(setBooks).catch(console.error);

  useEffect(() => { loadBooks(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createBook(form);
      setForm({ title: '', author: '', isbn: '', total_copies: 1 });
      loadBooks();
    } catch (e) {
      console.error(e);
      alert("Failed to create book");
    }
  };

  return (
    <div>
      <div className="page-title">Library Books</div>
      
      <div className="card-grid" style={{ marginBottom: '2rem' }}>
        <div className="glass-card">
          <h2>Add New Book</h2>
          <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
            <input placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
            <input placeholder="Author" value={form.author} onChange={e => setForm({...form, author: e.target.value})} required />
            <input placeholder="ISBN" value={form.isbn} onChange={e => setForm({...form, isbn: e.target.value})} required />
            <input type="number" placeholder="Total Copies" value={form.total_copies} onChange={e => setForm({...form, total_copies: parseInt(e.target.value)})} min="1" required />
            <button type="submit" className="btn">Add Book</button>
          </form>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>ISBN</th>
              <th>Availability</th>
            </tr>
          </thead>
          <tbody>
            {books.map(b => (
              <tr key={b.id}>
                <td>{b.title}</td>
                <td>{b.author}</td>
                <td>{b.isbn}</td>
                <td>
                  <span className={`badge ${b.available_copies > 0 ? 'badge-success' : 'badge-error'}`}>
                    {b.available_copies} / {b.total_copies} available
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
