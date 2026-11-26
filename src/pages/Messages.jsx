import React from 'react';
import { Mail, Clock, Trash2, Reply } from 'lucide-react';

export default function Messages() {
  const messages = [
    {
      id: 1,
      sender: 'Amit Sharma',
      email: 'amit.sharma@example.com',
      date: 'Today, 2:40 PM',
      subject: 'E-Commerce Website Collaboration',
      message:
        'Hi Shiva, I came across your portfolio and I am very impressed by BookVardi. We are looking to build a similar modern shopping solution and would love to collaborate.',
      status: 'New',
    },
    {
      id: 2,
      sender: 'Priya Verma',
      email: 'priya.v@example.com',
      date: 'Yesterday, 6:15 PM',
      subject: 'MERN Stack Role Inquiry',
      message:
        'Hello Shiva, our tech startup is actively hiring senior MERN Stack developers in Lucknow. Let us know if you are open to exploring this opportunity.',
      status: 'Read',
    },
    {
      id: 3,
      sender: 'Rajesh Kumar',
      email: 'rajesh.k@example.com',
      date: 'Nov 23, 2026',
      subject: 'College ERP Consultancy',
      message:
        'Greetings! We would like to consult with you regarding a university ERP integration based on your work on DigiCampusPro.',
      status: 'Replied',
    },
  ];

  return (
    <div className="space-y-6 text-left">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Contact Messages
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Review all messages submitted by recruiters and clients via your portfolio.
        </p>
      </div>

      <div className="space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className="rounded-2xl bg-slate-900/80 border border-slate-800/80 p-5 space-y-3 hover:border-slate-700 transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">{msg.subject}</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  From: <span className="text-slate-200 font-medium">{msg.sender}</span> ({msg.email})
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {msg.date}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    msg.status === 'New'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-slate-700/50 text-slate-300'
                  }`}
                >
                  {msg.status}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              {msg.message}
            </p>

            <div className="flex items-center justify-end gap-2 pt-1">
              <a
                href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject)}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
              >
                <Reply className="w-3.5 h-3.5" />
                <span>Reply</span>
              </a>
              <button className="p-1.5 rounded-xl text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors cursor-pointer">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
