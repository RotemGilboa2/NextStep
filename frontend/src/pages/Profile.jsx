import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LogOut, GraduationCap, Briefcase, CheckCircle2, Mail, Shield,
  Camera, FileText, ArrowRight, Sparkles, TrendingUp, Award, XCircle, Phone, Code, ClipboardList, Bookmark
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { base44 } from '@/api/base44Client';
import useUserProgress from '@/hooks/useUserProgress';

// Stage order: 1=Career Discovery, 2=Career Mentor, 3=CV Builder
const stageLabels = ['Career Discovery', 'Career Mentor', 'CV Builder'];

export default function Profile() {
  const navigate = useNavigate();
  const { progress, user, loading, updateProgress } = useUserProgress();
  const [appStats, setAppStats] = useState({ total: 0, interviews: 0, offers: 0, rejected: 0 });

  const handleLogout = () => base44.auth.logout('/welcome');

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    await updateProgress({ profile_image_url: file_url });
  };

  useEffect(() => {
    const loadStats = async () => {
      if (!user?.email) return;
      const apps = await base44.entities.JobApplication.filter({ user_email: user.email });
      setAppStats({
        total: apps.length,
        interviews: apps.filter(a => ['Technical Interview', 'Final Interview', 'HR Call'].includes(a.status)).length,
        offers: apps.filter(a => a.status === 'Offer').length,
        rejected: apps.filter(a => a.status === 'Rejected').length,
      });
    };
    loadStats();
  }, [user?.email]);

  if (loading) return null;

  const completedStages = progress?.completed_stages || [];
  const pct = progress?.progress_percentage || 0;
  const initials = (user?.full_name || 'U').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="min-h-screen bg-background px-4 py-6 pb-24">
      <div className="max-w-lg mx-auto space-y-4">

        {/* Page Title */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-heading text-2xl font-bold">Profile</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Manage your career journey</p>
        </motion.div>

        {/* Avatar Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-primary/10 to-card rounded-2xl border border-primary/15 p-5 text-center shadow-sm"
        >
          <div className="relative inline-block mb-3">
            {progress?.profile_image_url ? (
              <img src={progress.profile_image_url} alt="Profile" className="w-18 h-18 rounded-full object-cover border-4 border-primary/25 shadow-lg shadow-primary/10" style={{ width: 72, height: 72 }} />
            ) : (
              <div className="w-18 h-18 rounded-full bg-primary/15 flex items-center justify-center border-4 border-primary/25 shadow-lg shadow-primary/10" style={{ width: 72, height: 72 }}>
                <span className="text-xl font-black text-primary">{initials}</span>
              </div>
            )}
            <label className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center cursor-pointer hover:bg-primary/90 transition-colors shadow-md">
              <Camera className="w-3 h-3" />
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </label>
          </div>
          <h2 className="font-heading text-base font-bold">{user?.full_name || 'Student'}</h2>
          <div className="flex items-center justify-center gap-1.5 mt-1 text-muted-foreground">
            <Mail className="w-3 h-3" />
            <span className="text-xs">{user?.email}</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 mt-1">
            <Shield className="w-3 h-3 text-primary" />
            <span className="text-xs font-semibold text-primary capitalize">{user?.role || 'student'}</span>
          </div>
        </motion.div>

        {/* Journey Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="bg-card rounded-2xl border border-border p-4 shadow-sm"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Journey Progress
            </h3>
            <span className="text-xs font-black text-primary">{pct}%</span>
          </div>
          <Progress value={pct} className="h-2 mb-4" />
          <div className="space-y-2">
            {stageLabels.map((label, i) => {
              const completed = completedStages.includes(i + 1);
              return (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${completed ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/30' : 'bg-muted text-muted-foreground'}`}>
                    {completed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <span className="text-xs font-bold">{i + 1}</span>}
                  </div>
                  <span className={`text-sm ${completed ? 'font-medium text-foreground' : 'text-muted-foreground'}`}>{label}</span>
                  {completed && <span className="ml-auto text-[10px] text-primary font-bold">✓ Done</span>}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Degree & Paths */}
        {(progress?.degree || progress?.selected_job_paths?.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl border border-border p-4 shadow-sm space-y-3"
          >
            {progress?.degree && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <GraduationCap className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Degree</p>
                  <p className="text-sm font-semibold">{progress.degree}</p>
                </div>
              </div>
            )}
            {progress?.selected_job_paths?.length > 0 && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mt-0.5">
                  <Briefcase className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Career Paths</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {progress.selected_job_paths.map((path, i) => (
                      <span key={i} className="px-2 py-0.5 bg-primary/8 text-primary text-xs rounded-md border border-primary/10">{path}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* CV Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }}
          className="bg-gradient-to-br from-primary/8 to-card rounded-2xl border border-primary/20 p-4 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center shadow-sm">
              <FileText className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-bold">My CV</h3>
              <p className="text-[11px] text-muted-foreground">Build, edit, and improve your resume</p>
            </div>
            {completedStages.includes(3) && (
              <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold border border-primary/15">✓ Done</span>
            )}
          </div>
          <Button onClick={() => navigate('/cv-builder')} className="w-full h-9 rounded-xl text-sm font-semibold gap-2 shadow-sm shadow-primary/20">
            Open CV Builder <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>

        {/* Job Application Tracker — Summary Only */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.27 }}
          className="bg-card rounded-2xl border border-border p-4 shadow-sm"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-bold">Job Application Tracker</h3>
                <p className="text-[11px] text-muted-foreground">Track your job search progress</p>
              </div>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[
              { label: 'Total', value: appStats.total, color: 'text-foreground' },
              { label: 'Interviews', value: appStats.interviews, color: 'text-amber-600' },
              { label: 'Offers', value: appStats.offers, color: 'text-primary' },
              { label: 'Rejected', value: appStats.rejected, color: 'text-red-500' },
            ].map(stat => (
              <div key={stat.label} className="bg-muted/50 rounded-xl p-2 text-center border border-border">
                <p className={`text-xl font-black ${stat.color}`}>{stat.value}</p>
                <p className="text-[9px] text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>

          <Button
            onClick={() => navigate('/job-tracker')}
            variant="outline"
            className="w-full h-9 rounded-xl text-sm font-semibold gap-2 border-primary/20 text-primary hover:bg-primary/5"
          >
            Open Tracker <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>

        {/* Logout */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }}>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full h-11 rounded-xl text-sm font-semibold gap-2 border-destructive/20 text-destructive hover:bg-destructive/5"
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </Button>
        </motion.div>
      </div>
    </div>
  );
}