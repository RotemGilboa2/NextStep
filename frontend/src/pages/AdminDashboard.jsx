import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Activity, Target, FileText, MessageCircle, TrendingUp, ExternalLink } from 'lucide-react';
import useUserProgress from '@/hooks/useUserProgress';
import { MOCK_ADMIN_DATA } from '@/lib/careerData';
import AdminStatCard from '@/components/admin/AdminStatCard';
import AdminChart from '@/components/admin/AdminChart';
import AdminTopList from '@/components/admin/AdminTopList';

const d = MOCK_ADMIN_DATA;

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user, loading } = useUserProgress();

  if (loading) return null;

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🔒</span>
          </div>
          <h2 className="font-heading text-xl font-bold mb-2">Access Denied</h2>
          <p className="text-sm text-muted-foreground mb-4">This page is only available for admin users.</p>
          <button onClick={() => navigate('/')} className="text-primary text-sm font-semibold">← Back to Map</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-4 py-6 pb-24">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-6"
        >
          <button onClick={() => navigate('/')} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex-1">
              <h1 className="font-heading text-2xl font-bold">Admin Dashboard</h1>
              <p className="text-xs text-muted-foreground">Afeka Career Center Overview</p>
            </div>
            <button
              onClick={() => navigate('/backend-test')}
              className="flex items-center gap-2 px-3 py-2 bg-primary/10 hover:bg-primary/20 rounded-lg text-primary text-xs font-semibold transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Test Backend
            </button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <AdminStatCard icon={Users} label="Total Students" value={d.totalUsers} delay={0} />
          <AdminStatCard icon={Activity} label="Active Today" value={d.activeToday} delay={0.05} />
          <AdminStatCard icon={FileText} label="CVs Created" value={d.cvsCreated} delay={0.1} />
          <AdminStatCard icon={MessageCircle} label="Chat Sessions" value={d.chatConversations} delay={0.15} />
        </div>

        {/* Stage Completion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl border border-border p-5 mb-6 shadow-sm"
        >
          <h3 className="text-sm font-semibold mb-4">Stage Completion</h3>
          <div className="space-y-3">
            {[
              { label: 'Career Discovery', value: d.stage1Completed, total: d.totalUsers, color: 'bg-primary' },
              { label: 'CV Builder', value: d.stage2Completed, total: d.totalUsers, color: 'bg-primary/70' },
              { label: 'Career Mentor', value: d.stage3Completed, total: d.totalUsers, color: 'bg-primary/40' },
            ].map((stage, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">{stage.label}</span>
                  <span className="font-semibold">{stage.value}/{stage.total}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${stage.color}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${(stage.value / stage.total) * 100}%` }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Charts & Lists */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <AdminChart data={d.weeklyActivity} title="Weekly Activity" />
          <AdminTopList data={d.topDegrees} title="Most Selected Degrees" icon={Target} />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <AdminTopList data={d.topJobPaths} title="Top Career Paths" icon={TrendingUp} />
          <AdminTopList data={d.commonTopics} title="Popular Chat Topics" icon={MessageCircle} dataKey="topic" />
        </div>
      </div>
    </div>
  );
}