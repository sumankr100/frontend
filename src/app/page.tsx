"use client";

import { useEffect, useState } from 'react';
import { getBooks, getMembers } from '@/lib/api';
import Link from 'next/link';

export default function Dashboard() {
  const [stats, setStats] = useState({ books: 0, members: 0 });

  useEffect(() => {
    Promise.all([getBooks(), getMembers()])
      .then(([books, members]) => {
        setStats({
          books: books?.length || 0,
          members: members?.length || 0
        });
      })
      .catch(console.error);
  }, []);

  return (
    <div>
      <div className="page-title">Dashboard</div>
      
      <div className="card-grid">
        <div className="glass-card">
          <h2 style={{ color: 'var(--text-secondary)' }}>Total Books</h2>
          <div className="stat-value">{stats.books}</div>
          <p style={{ marginTop: '1rem' }}><Link href="/books" className="btn btn-secondary">Manage Books</Link></p>
        </div>
        
        <div className="glass-card">
          <h2 style={{ color: 'var(--text-secondary)' }}>Total Members</h2>
          <div className="stat-value">{stats.members}</div>
          <p style={{ marginTop: '1rem' }}><Link href="/members" className="btn btn-secondary">Manage Members</Link></p>
        </div>

        <div className="glass-card">
          <h2 style={{ color: 'var(--text-secondary)' }}>Quick Actions</h2>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
            <Link href="/loans" className="btn">Record a Loan</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
