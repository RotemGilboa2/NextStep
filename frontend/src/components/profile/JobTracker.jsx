import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, Pencil, Trash2, ExternalLink, Briefcase, X, Check,
  TrendingUp, Phone, Code, ClipboardList, Award, XCircle, Bookmark
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { base44 } from '@/api/base44Client';

const STATUS_OPTIONS = ['Saved', 'Applied', 'HR Call', 'Technical Interview', 'Home Assignment', 'Final Interview', 'Offer', 'Rejected'];
const JOB_TYPE_OPTIONS = ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Mobile Developer', 'Data Analyst', 'QA Automation', 'DevOps', 'Cyber Security', 'Other'];

const statusConfig = {
  'Saved':               { color: 'bg-slate-100 text-slate-600 border-slate-200', icon: Bookmark },
  'Applied':             { color: 'bg-blue-100 text-blue-700 border-blue-200', icon: ClipboardList },
  'HR Call':             { color: 'bg-purple-100 text-purple-700 border-purple-200', icon: Phone },
  'Technical Interview': { color: 'bg-amber-100 text-amber-700 border-amber-200', icon: Code },
  'Home Assignment':     { color: 'bg-orange-100 text-orange-700 border-orange-200', icon: ClipboardList },
  'Final Interview':     { color: 'bg-cyan-100 text-cyan-700 border-cyan-200', icon: TrendingUp },
  'Offer':               { color: 'bg-green-100 text-green-700 border-green-200', icon: Award },
  'Rejected':            { color: 'bg-red-100 text-red-600 border-red-200', icon: XCircle },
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
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="overflow-hidden"
    >
      <div className="bg-accent/40 rounded-2xl border border-primary/20 p-4 mt-2 space-y-3">
        <h4 className="text-sm font-bold text-foreground">{initial?.id ? 'Edit Application' : 'Add New Application'}</h4>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1 block">Company *</label>
            <Input
              value={form.company}
              onChange={e => set('company', e.target.value)}
              placeholder="e.g. Google"
              className="h-8 text-xs rounded-lg"
            />
          </div>
          <div>
            <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1 block">Job Title *</label>
            <Input
              value={form.job_title}
              onChange={e => set('job_title', e.target.value)}
              placeholder="e.g. Junior Dev"
              className="h-8 text-xs rounded-lg"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1 block">Job Type</label>
            <select
              value={form.job_type}
              onChange={e => set('job_type', e.target.value)}
              className="w-full h-8 text-xs rounded-lg border border-input bg-background px-2"
            >
              {JOB_TYPE_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1 block">Status</label>
            <select
              value={form.status}
              onChange={e => set('status', e.target.value)}
              className="w-full h-8 text-xs rounded-lg border border-input bg-background px-2"
            >
              {STATUS_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1 block">Date Applied</label>
            <Input
              type="date"
              value={form.application_date}
              onChange={e => set('application_date', e.target.value)}
              className="h-8 text-xs rounded-lg"
            />
          </div>
          <div>
            <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1 block">Job URL</label>
            <Input
              value={form.job_url}
              onChange={e => set('job_url', e.target.value)}
              placeholder="https://..."
              className="h-8 text-xs rounded-lg"
            />
          </div>
        </div>

        <div>
          <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1 block">Notes</label>
          <Input
            value={form.notes}
            onChange={e => set('notes', e.target.value)}
            placeholder="Recruiter name, next steps..."
            className="h-8 text-xs rounded-lg"
          />
        </div>

        <div className="flex gap-2 pt-1">
          <Button
            onClick={handleSave}
            disabled={saving || !form.company || !form.job_title}
            className="flex-1 h-9 rounded-xl text-xs font-semibold gap-1.5"
          >
            {saving ? (
              <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            ) : (
              <><Check className="w-3.5 h-3.5" /> Save</>
            )}
          </Button>
          <Button variant="outline" onClick={onCancel} className="h-9 rounded-xl text-xs px-4">
            <X className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

export default function JobTracker({ userEmail }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingApp, setEditingApp] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All');

  const load = async () => {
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

  const handleSaved = () => {
    setShowForm(false);
    setEditingApp(null);
    load();
  };

  // Summary counts
  const total = applications.length;
  const interviews = applications.filter(a => ['Technical Interview', 'Final Interview', 'HR Call'].includes(a.status)).length;
  const offers = applications.filter(a => a.status === 'Offer').length;
  const rejected = applications.filter(a => a.status === 'Rejected').length;

  const filtered = filterStatus === 'All' ? applications : applications.filter(a => a.status === filterStatus);

  return (
    <div className="space-y-4">
      {/* Summary stats */}
      {total > 0 && (
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: 'Total', value: total, color: 'text-foreground' },
            { label: 'Interviews', value: interviews, color: 'text-amber-600' },
            { label: 'Offers', value: offers, color: 'text-primary' },
            { label: 'Rejected', value: rejected, color: 'text-red-500' },
          ].map(stat => (
            <div key={stat.label} className="bg-muted/50 rounded-xl p-2.5 text-center border border-border">
              <p className={`text-lg font-black ${stat.color}`}>{stat.value}</p>
              <p className="text-[9px] text-muted-foreground font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Filter pills */}
      {total > 0 && (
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
      )}

      {/* Add button */}
      {!showForm && !editingApp && (
        <Button
          onClick={() => setShowForm(true)}
          variant="outline"
          className="w-full h-10 rounded-xl text-xs font-semibold gap-2 border-dashed border-primary/30 text-primary hover:bg-primary/5"
        >
          <Plus className="w-4 h-4" /> Add Application
        </Button>
      )}

      {/* Add form */}
      <AnimatePresence>
        {showForm && (
          <AppForm
            userEmail={userEmail}
            onSave={handleSaved}
            onCancel={() => setShowForm(false)}
          />
        )}
      </AnimatePresence>

      {/* Empty state */}
      {!loading && total === 0 && !showForm && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-8"
        >
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
            <Briefcase className="w-7 h-7 text-primary/60" />
          </div>
          <p className="text-sm font-semibold text-foreground mb-1">No applications yet</p>
          <p className="text-xs text-muted-foreground">Start tracking your job applications here</p>
        </motion.div>
      )}

      {/* Applications list */}
      <div className="space-y-2">
        <AnimatePresence>
          {filtered.map((app, i) => (
            <React.Fragment key={app.id}>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ delay: i * 0.04 }}
                className="bg-card rounded-xl border border-border p-3 hover:border-primary/20 hover:shadow-sm transition-all duration-200"
              >
                <div className="flex items-start gap-3">
                  {/* Company initial */}
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-black text-primary">
                      {app.company[0]?.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-foreground truncate">{app.company}</p>
                        <p className="text-[11px] text-muted-foreground truncate">{app.job_title}</p>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        {app.job_url && (
                          <a
                            href={app.job_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-7 h-7 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <button
                          onClick={() => setEditingApp(editingApp?.id === app.id ? null : app)}
                          className="w-7 h-7 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(app.id)}
                          className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center text-muted-foreground hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      <StatusBadge status={app.status} />
                      {app.job_type && (
                        <span className="text-[10px] text-muted-foreground">{app.job_type}</span>
                      )}
                      {app.application_date && (
                        <span className="text-[10px] text-muted-foreground">{app.application_date}</span>
                      )}
                    </div>

                    {app.notes && (
                      <p className="text-[11px] text-muted-foreground mt-1.5 truncate">{app.notes}</p>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Inline edit form */}
              <AnimatePresence>
                {editingApp?.id === app.id && (
                  <AppForm
                    initial={editingApp}
                    userEmail={userEmail}
                    onSave={handleSaved}
                    onCancel={() => setEditingApp(null)}
                  />
                )}
              </AnimatePresence>
            </React.Fragment>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}