const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE}/api/v1${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || `API error: ${response.status}`);
  }

  return response.json();
}

// Book API
export const getBooks = () => fetchAPI('/books');
export const createBook = (data: any) => fetchAPI('/books', { method: 'POST', body: JSON.stringify(data) });

// Member API
export const getMembers = () => fetchAPI('/members');
export const createMember = (data: any) => fetchAPI('/members', { method: 'POST', body: JSON.stringify(data) });

// Loan API
export const borrowBook = (data: any) => fetchAPI('/loans/borrow', { method: 'POST', body: JSON.stringify(data) });
export const returnBook = (data: any) => fetchAPI('/loans/return', { method: 'POST', body: JSON.stringify(data) });
export const getMemberLoans = (memberId: string) => fetchAPI(`/loans/member/${memberId}`);
