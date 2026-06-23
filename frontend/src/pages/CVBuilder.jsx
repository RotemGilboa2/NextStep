import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, Sparkles, Wand2, AlertTriangle, Save, Eye, Edit3, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import useUserProgress from '@/hooks/useUserProgress';
import { MOCK_AI_CV_SUGGESTIONS } from '@/lib/careerData';
import CVForm from '@/components/cv/CVForm';
import CVPreview from '@/components/cv/CVPreview';
import CVProgressBar from '@/components/cv/CVProgressBar';

const defaultCV = {
  full_name: '', phone: '', location: '', linkedin_url: '', github_url: '', portfolio_url: '',
  summary: '',
  education: [{ institution: 'Afeka Academic College of Engineering', degree: "Bachelor's", field: '', start_year: '', end_year: '' }],
  experience: [],
  projects: [],
  skills: [],
  languages: [{ language: 'Hebrew', level: 'Native' }, { language: 'English', level: 'Fluent' }],
};

function computeCompletion(cv) {
  let score = 0;
  const max = 10;
  if (cv.full_name) score++;
  if (cv.phone) score++;
  if (cv.location) score++;
  if (cv.linkedin_url) score++;
  if (cv.github_url) score++;
  if (cv.summary?.length > 30) score++;
  if ((cv.education || []).some(e => e.institution && e.field)) score++;
  if ((cv.experience || []).length > 0) score++;
  if ((cv.projects || []).length >= 2) score++;
  if ((cv.skills || []).length >= 3) score++;
  return Math.round((score / max) * 100);
}

export default function CVBuilder() {
  const navigate = useNavigate();
  const { completeStage, user } = useUserProgress();
  const [cvData, setCvData] = useState(defaultCV);
  const [cvProfile, setCvProfile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingAI, setLoadingAI] = useState(false);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('edit');
  const [savedPing, setSavedPing] = useState(false);

  const completion = computeCompletion(cvData);

  useEffect(() => { loadCV(); }, []);

  const loadCV = async () => {
    const me = await base44.auth.me();
    const records = await base44.entities.CVProfile.filter({ user_email: me.email });
    if (records.length > 0) {
      setCvProfile(records[0]);
      const r = records[0];
      setCvData({
        full_name: r.full_name || me.full_name || '',
        phone: r.phone || '',
        location: r.location || '',
        linkedin_url: r.linkedin_url || '',
        github_url: r.github_url || '',
        portfolio_url: r.portfolio_url || '',
        summary: r.summary || '',
        education: r.education?.length ? r.education : defaultCV.education,
        experience: r.experience || [],
        projects: r.projects || [],
        skills: r.skills || [],
        languages: r.languages?.length ? r.languages : defaultCV.languages,
      });
      if (r.ai_suggestions?.length) setSuggestions(r.ai_suggestions);
    } else {
      setCvData(prev => ({ ...prev, full_name: me.full_name || '' }));
    }
  };

  const saveCV = async () => {
    setSaving(true);
    const me = await base44.auth.me();
    const payload = { user_email: me.email, ...cvData, ai_suggestions: suggestions };
    if (cvProfile) {
      const updated = await base44.entities.CVProfile.update(cvProfile.id, payload);
      setCvProfile(updated);
    } else {
      const created = await base44.entities.CVProfile.create(payload);
      setCvProfile(created);
    }
    setSaving(false);
    setSavedPing(true);
    setTimeout(() => setSavedPing(false), 2000);
  };

  const handleImproveCV = async () => {
    setLoadingAI(true);
    setShowSuggestions(true);
    await new Promise(r => setTimeout(r, 1400));
    setSuggestions(MOCK_AI_CV_SUGGESTIONS.sort(() => Math.random() - 0.5).slice(0, 5));
    setLoadingAI(false);
  };

  const handleCheckMissing = () => {
    const missing = [];
    if (!cvData.summary) missing.push('⚠️ Add a professional summary');
    if (!cvData.linkedin_url) missing.push('⚠️ Add your LinkedIn URL');
    if (!cvData.github_url) missing.push('⚠️ Add your GitHub URL');
    if (cvData.projects.length === 0) missing.push('⚠️ Add at least 2–3 projects');
    if (cvData.skills.length < 3) missing.push('⚠️ Add more technical skills');
    if (!cvData.phone) missing.push('⚠️ Add your phone number');
    if (missing.length === 0) missing.push('✅ Your CV looks great!');
    setSuggestions(missing);
    setShowSuggestions(true);
  };

  const handleComplete = async () => {
    setSaving(true);
    await saveCV();
    await completeStage(3);
    setSaving(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-background/90 backdrop-blur-xl border-b border-border flex-shrink-0">
        <div className="flex items-center gap-3 px-4 py-3 max-w-6xl mx-auto">
          <button onClick={() => navigate('/')} className="p-2 rounded-xl hover:bg-muted transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="font-heading text-base font-bold">CV Builder</h1>
            <p className="text-[11px] text-muted-foreground">Stage 3 of 3</p>
          </div>

          {/* Completion badge */}
          <div className="hidden sm:flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold">
              <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary rounded-full"
                  animate={{ width: `${completion}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <span className="text-primary">{completion}%</span>
            </div>
          </div>

          <Button
            onClick={saveCV}
            disabled={saving}
            variant="outline"
            size="sm"
            className={`rounded-xl gap-1.5 text-xs transition-all ${savedPing ? 'border-primary text-primary' : ''}`}
          >
            {savedPing ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
            {savedPing ? 'Saved!' : 'Save'}
          </Button>
        </div>

        {/* AI action bar */}
        <div className="border-t border-border/50 px-4 py-2 max-w-6xl mx-auto">
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5 no-scrollbar">
            <button
              onClick={handleImproveCV}
              disabled={loadingAI}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-semibold whitespace-nowrap hover:bg-primary/90 transition-colors flex-shrink-0"
            >
              {loadingAI ? (
                <div className="w-3.5 h-3.5 border border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              ) : (
                <Wand2 className="w-3.5 h-3.5" />
              )}
              Improve with AI
            </button>
            <button
              onClick={handleCheckMissing}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-muted text-foreground rounded-lg text-xs font-semibold whitespace-nowrap hover:bg-muted/80 transition-colors flex-shrink-0"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              Check missing
            </button>

            {/* Mobile tabs */}
            <div className="ml-auto flex items-center gap-1 bg-muted rounded-lg p-0.5 flex-shrink-0 md:hidden">
              <button
                onClick={() => setActiveTab('edit')}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  activeTab === 'edit' ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground'
                }`}
              >
                <Edit3 className="w-3 h-3" /> Edit
              </button>
              <button
                onClick={() => setActiveTab('preview')}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  activeTab === 'preview' ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground'
                }`}
              >
                <Eye className="w-3 h-3" /> Preview
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* AI Suggestions strip */}
      <AnimatePresence>
        {showSuggestions && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-border bg-card/50 overflow-hidden"
          >
            <div className="max-w-6xl mx-auto px-4 py-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <Sparkles className="w-3.5 h-3.5" />
                  {loadingAI ? 'Analyzing your CV...' : 'AI Suggestions'}
                </div>
                {!loadingAI && (
                  <button onClick={() => setShowSuggestions(false)} className="text-xs text-muted-foreground hover:text-foreground">
                    Dismiss
                  </button>
                )}
              </div>
              {loadingAI ? (
                <div className="flex gap-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-8 bg-muted rounded-lg animate-pulse flex-1" />
                  ))}
                </div>
              ) : (
                <div className="flex gap-2 overflow-x-auto pb-0.5">
                  {suggestions.map((s, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex-shrink-0 text-xs bg-card border border-border rounded-lg px-3 py-2 max-w-[220px] shadow-sm"
                    >
                      {s}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main: split layout */}
      <div className="flex-1 max-w-6xl mx-auto w-full px-4 py-4 pb-28">
        <div className="grid md:grid-cols-2 gap-6 h-full">

          {/* Left: Form */}
          <div className={`${activeTab === 'preview' ? 'hidden md:block' : ''} space-y-0`}>
            {/* Completion bar mobile */}
            <div className="md:hidden flex items-center gap-2 mb-4">
              <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary rounded-full"
                  animate={{ width: `${completion}%` }}
                />
              </div>
              <span className="text-xs font-bold text-primary">{completion}% complete</span>
            </div>
            <CVForm cvData={cvData} onChange={setCvData} />
          </div>

          {/* Right: Preview */}
          <div className={`${activeTab === 'edit' ? 'hidden md:block' : ''}`}>
            <div className="md:sticky md:top-36">
              <div className="flex items-center gap-2 mb-3">
                <Eye className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold">Live Preview</span>
                <span className="ml-auto text-xs text-muted-foreground">Updates in real-time</span>
              </div>
              <CVPreview cvData={cvData} userEmail={user?.email} />
            </div>
          </div>
        </div>

        {/* Complete button */}
        <div className="mt-8">
          <Button
            onClick={handleComplete}
            disabled={saving}
            className="w-full h-13 rounded-xl text-base font-semibold gap-2 shadow-lg shadow-primary/25"
            style={{ height: '52px' }}
          >
            {saving
              ? <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              : <><Check className="w-5 h-5" /> Complete Stage 3 — Save & Continue</>
            }
          </Button>
        </div>
      </div>
    </div>
  );
}