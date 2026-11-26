'use client';

import { useState, useEffect } from 'react';
import { LifeBuoy, PlusCircle, AlertCircle, CheckCircle2 } from 'lucide-react';

interface Ticket {
  id: number;
  customerName: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

export default function SupportPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const fetchTickets = () => {
    fetch('http://localhost:5000/api/support')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setTickets(data.tickets);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch support tickets:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    fetch('http://localhost:5000/api/support', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customerName, subject, message }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setSuccessMsg('Support ticket submitted successfully.');
          setCustomerName('');
          setSubject('');
          setMessage('');
          fetchTickets();
        } else {
          setErrorMsg(data.error || 'Failed to submit ticket.');
        }
      })
      .catch((err) => {
        setErrorMsg('Network error while submitting ticket.');
      });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Support & Ticket Portal</h1>
        <p className="text-slate-500 mt-1">Submit inquiries or track resolution status with our customer success team.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Ticket Submission Form */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
            <PlusCircle className="w-5 h-5 mr-2 text-indigo-600" /> Submit New Ticket
          </h3>
          {successMsg && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg text-sm flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-2 flex-shrink-0" /> {successMsg}
            </div>
          )}
          {errorMsg && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm flex items-center">
              <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" /> {errorMsg}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">Your Name / Org</label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. John Doe"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">Subject</label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Inquiry regarding shipment"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">Message Details</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your inquiry or issue..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition shadow-sm"
            >
              Submit Ticket
            </button>
          </form>
        </div>

        {/* Tickets List */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold text-slate-900">Active Support Tickets</h3>
          {loading ? (
            <div className="text-center py-12 text-slate-400 bg-white rounded-2xl border border-slate-200">Loading tickets...</div>
          ) : tickets.length === 0 ? (
            <div className="text-center py-12 text-slate-400 bg-white rounded-2xl border border-slate-200">No support tickets found.</div>
          ) : (
            tickets.map((t) => (
              <div key={t.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">{t.subject}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Submitted by <span className="font-semibold text-slate-700">{t.customerName}</span> on {new Date(t.createdAt).toLocaleString()}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${t.status === 'Open' ? 'bg-amber-50 text-amber-700' : t.status === 'In Progress' ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-700'}`}>
                    {t.status}
                  </span>
                </div>
                {/* INTENTIONAL STORED XSS RENDERING */}
                <div
                  className="p-4 bg-slate-50 rounded-xl text-sm text-slate-700 border border-slate-100"
                  dangerouslySetInnerHTML={{ __html: t.message }}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
