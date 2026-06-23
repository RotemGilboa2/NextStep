import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, Pencil, Trash2, ExternalLink, Briefcase, X, Check,
  TrendingUp, Phone, Code, ClipboardList, Award, XCircle, Bookmark,
  ArrowLeft, Search, Filter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { base44 } from '@/api/base44Client';
import useUserProgress from '@/hooks/useUserProgress';

const STATUS_OPTIONS = ['Saved', 'Applied', 'HR Call', 'Technical Interview', 'Home Assignment', 'Final Interview', 'Offer', 'Rejected'];
const JOB_TYPE_OPTIONS = ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Mobile Developer', 'Data Analyst', 'QA Automation', 'DevOps', 'Cyber Security', 'Other'];

const statusConfig = {
  'Saved':               { color: 'bg-slate-100 text-slate-600 border-slate-200', bar: 'bg-slate-400', icon: Bookmark, step: 0 },
  'Applied':             { color: 'bg-blue-100 text-blue-700 border-blue-200', bar: 'bg-blue-500', icon: ClipboardList, step: 1 },
  'HR Call':             { color: 'bg-purple-100 text-purple-700 border-purple-200', bar: 'bg-purple-500', icon: Phone, step: 2 },
  'Technical Interview': { color: 'bg-amber-100 text-amber-700 border-amber-200', bar: 'bg-amber-500', icon: Code, step: 3 },
  'Home Assignment':     { color: 'bg-orange-100 text-orange-700 border-orange-200', bar: 'bg-orange-500', icon: ClipboardList, step: 4 },
  'Final Interview':     { color: 'bg-cyan-100 text-cyan-700 border-cyan-200', bar: 'bg-cyan-500', icon: TrendingUp, step: 5 },
  'Offer':               { color: 'bg-green-100 text-green-700 border-green-200', bar: 'bg-green-500', icon: Award, step: 6 },
  'Rejected':            { color: 'bg-red-100 text-red-600 border-red-200', bar: 'bg-red-400', icon: XCircle, step: -1 },
};

const EMPTY_FORM = { company: '', job_title: '', job_type: 'Frontend Developer', status: 'Applied', application_date: '', notes: '', job_url: '' };

function StatusBadge({ status }) {
  const cfg = statusConfig[status] || statusConfig['Saved'];
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${cfg.color}`}>
      <Icon className="w-2.5 h-2.5" />
      {status}
    </span>
  );
}

function ProgressBar({ status }) {
  const cfg = statusConfig[status] || statusConfig['Saved'];
  if (status === 'Rejected') return (
    <div className="flex gap-0.5 mt-2">
      {STATUS_OPTIONS.filter(s => s !== 'Rejected').map((_, i) => (
        <div key={i} className="flex-1 h-1 rounded-full bg-red-200" />
      ))}
    </div>
  );
  const steps = STATUS_OPTIONS.filter(s => s !== 'Rejected');
  const currentStep = cfg.step;
  return (
    <div className="flex gap-0.5 mt-2">
      {steps.map((_, i) => (
        <div key={i} className={`flex-1 h-1 rounded-full transition-all ${i <= currentStep ? cfg.bar : 'bg-muted'}`} />
      ))}
    </div>
  );
}

function AppForm({ initial, onSave, onCancel, userEmail }) {
  const [form, setForm] = useState(initial || EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = async () => {
    if (!form.company || !form.job_title) return;
    setSaving(true);
    if (initial?.id) {
      await base44.entities.JobApplication.update(initial.id, form);
    } else {
      await base44.entities.JobApplication.create({ ...form, user_email: userEmail });
    }
    setSaving(false);
    onSave();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-card rounded-2xl border border-primary/25 shadow-lg p-5 space-y-4"
    >
      <h4 className="text-sm font-bold">{initial?.id ? 'Edit Application' : 'Add New Application'}</h4>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1 block">Company *</label>
          <Input value={form.company} onChange={e => set('company', e.target.value)} placeholder="e.g. Google" className="h-9 text-sm rounded-xl" />
        </div>
        <div>
          <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1 block">Job Title *</label>
          <Input value={form.job_title} onChange={e => set('job_title', e.target.value)} placeholder="e.g. Junior Dev" className="h-9 text-sm rounded-xl" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1 block">Job Type</label>
          <select value={form.job_type} onChange={e => set('job_type', e.target.value)} className="w-full h-9 text-sm rounded-xl border border-input bg-background px-2">
            {JOB_TYPE_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1 block">Status</label>
          <select value={form.status} onChange={e => set('status', e.target.value)} className="w-full h-9 text-sm rounded-xl border border-input bg-background px-2">
            {STATUS_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1 block">Date Applied</label>
          <Input type="date" value={form.application_date} onChange={e => set('application_date', e.target.value)} className="h-9 text-sm rounded-xl" />
        </div>
        <div>
          <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1 block">Job URL</label>
          <Input value={form.job_url} onChange={e => set('job_url', e.target.value)} placeholder="https://..." className="h-9 text-sm rounded-xl" />
        </div>
      </div>
      <div>
        <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1 block">Notes</label>
        <Input value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Recruiter name, next steps..." className="h-9 text-sm rounded-xl" />
      </div>
      <div className="flex gap-2">
        <Button onClick={handleSave} disabled={saving || !form.company || !form.job_title} className="flex-1 h-10 rounded-xl text-sm gap-1.5">
          {saving ? <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" /> : <><Check className="w-4 h-4" /> Save</>}
        </Button>
        <Button variant="outline" onClick={onCancel} className="h-10 rounded-xl px-4"><X className="w-4 h-4" /></Button>
      </div>
    </motion.div>
  );
}

function AppCard({ app, onEdit, onDelete, editingId, setEditingId, userEmail, onSaved }) {
  const cfg = statusConfig[app.status] || statusConfig['Saved'];
  const Icon = cfg.icon;
  const isEditing = editingId === app.id;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      layout
    >
      <div className="bg-card rounded-2xl border border-border hover:border-primary/20 hover:shadow-md transition-all duration-200 overflow-hidden">
        {/* Status top bar */}
        <div className={`h-1 ${cfg.bar}`} />
        <div className="p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-black text-primary">{app.company[0]?.toUpperCase()}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold truncate">{app.company}</p>
                  <p className="text-xs text-muted-foreground">{app.job_title}</p>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  {app.job_url && (
                    <a href={app.job_url} target="_blank" rel="noopener noreferrer"
                      className="w-7 h-7 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button onClick={() => setEditingId(isEditing ? null : app.id)}
                    className="w-7 h-7 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => onDelete(app.id)}
                    className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center text-muted-foreground hover:text-red-500 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <StatusBadge status={app.status} />
                {app.job_type && <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-md">{app.job_type}</span>}
                {app.application_date && <span className="text-[10px] text-muted-foreground">{app.application_date}</span>}
              </div>
              {app.notes && <p className="text-[11px] text-muted-foreground mt-1.5 truncate">{app.notes}</p>}
              <ProgressBar status={app.status} />
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isEditing && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mt-2"
          >
            <AppForm
              initial={app}
              userEmail={userEmail}
              onSave={() => { setEditingId(null); onSaved(); }}
              onCancel={() => setEditingId(null)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function JobTrackerPage() {
  const navigate = useNavigate();
  const { user } = useUserProgress();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All');
  const [search, setSearch] = useState('');

  const userEmail = user?.email;

  const load = async () => {
    if (!userEmail) return;
    setLoading(true);
    const data = await base44.entities.JobApplication.filter({ user_email: userEmail }, '-created_date');
    setApplications(data);
    setLoading(false);
  };

  useEffect(() => { if (userEmail) load(); }, [userEmail]);

  const handleDelete = async (id) => {
    await base44.entities.JobApplication.delete(id);
    setApplications(prev => prev.filter(a => a.id !== id));
  };

  const total = applications.length;
  const interviews = applications.filter(a => ['Technical Interview', 'Final Interview', 'HR Call'].includes(a.status)).length;
  const offers = applications.filter(a => a.status === 'Offer').length;
  const rejected = applications.filter(a => a.status === 'Rejected').length;

  const filtered = applications.filter(a => {
    const matchStatus = filterStatus === 'All' || a.status === filterStatus;
    const matchSearch = !search || a.company.toLowerCase().includes(search.toLowerCase()) || a.job_title.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-background/90 backdrop-blur-xl border-b border-border">
        <div className="max-w-2xl mx-auto px-4 py-3.5 flex items-center gap-3">
          <button onClick={() => navigate('/profile')} className="p-2 rounded-xl hover:bg-muted transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h1 className="font-heading text-lg font-bold">Job Application Tracker</h1>
            <p className="text-[11px] text-muted-foreground">{total} application{total !== 1 ? 's' : ''} tracked</p>
          </div>
          <Button onClick={() => { setShowForm(true); setEditingId(null); }} className="h-9 rounded-xl text-xs gap-1.5">
            <Plus className="w-4 h-4" /> Add
          </Button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 pt-5 space-y-5">
        {/* Summary Stats */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: 'Total', value: total, color: 'text-foreground', bg: 'bg-muted/50' },
            { label: 'Interviews', value: interviews, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-100' },
            { label: 'Offers', value: offers, color: 'text-primary', bg: 'bg-primary/5 border-primary/10' },
            { label: 'Rejected', value: rejected, color: 'text-red-500', bg: 'bg-red-50 border-red-100' },
          ].map(stat => (
            <div key={stat.label} className={`${stat.bg} rounded-2xl p-3 text-center border`}>
              <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
              <p className="text-[9px] text-muted-foreground font-semibold uppercase tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Add form */}
        <AnimatePresence>
          {showForm && (
            <AppForm
              userEmail={userEmail}
              onSave={() => { setShowForm(false); load(); }}
              onCancel={() => setShowForm(false)}
            />
          )}
        </AnimatePresence>

        {/* Search + Filter */}
        {total > 0 && (
          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by company or role..."
                className="pl-9 h-10 rounded-xl text-sm"
              />
            </div>
            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {['All', ...STATUS_OPTIONS].map(s => (
                <button
                  key={s}
                  onClick={() => setFilterStatus(s)}
                  className={`flex-shrink-0 px-2.5 py-1 rounded-full text-[10px] font-semibold border transition-all ${
                    filterStatus === s
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card text-muted-foreground border-border hover:border-primary/30'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Empty state */}
        {!loading && total === 0 && !showForm && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-8 h-8 text-primary/50" />
            </div>
            <p className="text-base font-bold text-foreground mb-2">No applications yet</p>
            <p className="text-sm text-muted-foreground mb-6">Start tracking your job applications here</p>
            <Button onClick={() => setShowForm(true)} className="gap-2 rounded-xl">
              <Plus className="w-4 h-4" /> Add Your First Application
            </Button>
          </motion.div>
        )}

        {/* Applications */}
        <div className="space-y-3">
          <AnimatePresence>
            {filtered.map(app => (
              <AppCard
                key={app.id}
                app={app}
                onDelete={handleDelete}
                editingId={editingId}
                setEditingId={setEditingId}
                userEmail={userEmail}
                onSaved={load}
              />
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && total > 0 && (
          <div className="text-center py-8 text-muted-foreground text-sm">
            No applications match your filter.
          </div>
        )}
      </div>
    </div>
  );
}