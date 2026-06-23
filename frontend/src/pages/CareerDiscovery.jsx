import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import useUserProgress from '@/hooks/useUserProgress';
import { JOB_PATHS } from '@/lib/careerData';
import JobPathCard from '@/components/career/JobPathCard';

const DEGREES = [
  {
    id: 'Computer Science',
    subtitle: 'Code, algorithms & systems',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=220&fit=crop&q=80',
    hasContent: true,
  },
  {
    id: 'Data Science',
    subtitle: 'AI, analytics & big data',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=220&fit=crop&q=80',
    hasContent: false,
  },
  {
    id: 'Software Engineering',
    subtitle: 'Systems design & architecture',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=220&fit=crop&q=80',
    hasContent: false,
  },
  {
    id: 'Electrical Engineering',
    subtitle: 'Circuits, chips & power',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=220&fit=crop&q=80',
    hasContent: false,
  },
  {
    id: 'Mechanical Engineering',
    subtitle: 'Machines, gears & materials',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=220&fit=crop&q=80',
    hasContent: false,
  },
  {
    id: 'Industrial Engineering and Management',
    subtitle: 'Processes, workflow & operations',
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&h=220&fit=crop&q=80',
    hasContent: false,
  },
  {
    id: 'Biomedical Engineering',
    subtitle: 'Health tech & medical devices',
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=400&h=220&fit=crop&q=80',
    hasContent: false,
  },
];

export default function CareerDiscovery() {
  const navigate = useNavigate();
  const { progress, updateProgress, completeStage } = useUserProgress();
  const [step, setStep] = useState('degree'); // 'degree' | 'paths'
  const [degree, setDegree] = useState(progress?.degree || '');
  const [selectedPaths, setSelectedPaths] = useState(progress?.selected_job_paths || []);
  const [expandedPath, setExpandedPath] = useState(null);
  const [saving, setSaving] = useState(false);

  const selectedDegree = DEGREES.find(d => d.id === degree);
  const hasContent = selectedDegree?.hasContent;
  const availablePaths = JOB_PATHS[degree] || [];

  const togglePath = (path) => {
    setSelectedPaths(prev =>
      prev.includes(path) ? prev.filter(p => p !== path) : [...prev, path]
    );
  };

  const handleDegreeSelect = (degreeId) => {
    setDegree(degreeId);
    const deg = DEGREES.find(d => d.id === degreeId);
    if (deg?.hasContent) {
      setTimeout(() => setStep('paths'), 200);
    } else {
      setTimeout(() => setStep('coming-soon'), 200);
    }
  };

  const handleComplete = async () => {
    if (!degree) return;
    setSaving(true);
    await updateProgress({ degree, selected_job_paths: selectedPaths });
    await completeStage(1);
    setSaving(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-background/90 backdrop-blur-xl border-b border-border">
        <div className="flex items-center gap-3 px-4 py-3.5 max-w-3xl mx-auto">
          <button
            onClick={() => step !== 'degree' ? setStep('degree') : navigate('/')}
            className="p-2 rounded-xl hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h1 className="font-heading text-base font-bold">Career Discovery</h1>
            <p className="text-[11px] text-muted-foreground">
              {step === 'degree' ? 'Step 1 of 2 — Choose your degree' : 'Step 2 of 2 — Select career paths'}
            </p>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 rounded-full">
            <span className="text-xs font-bold text-primary">Stage 1</span>
          </div>
        </div>

        {/* Step progress */}
        <div className="flex h-1 max-w-3xl mx-auto">
          <div className={`h-full transition-all duration-500 bg-primary ${step === 'degree' ? 'w-1/2' : 'w-full'}`} />
          <div className="flex-1 bg-muted" />
        </div>
      </div>

      <AnimatePresence mode="wait">

        {/* Step 1: Degree Selection Grid */}
        {step === 'degree' && (
          <motion.div
            key="degree"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="max-w-3xl mx-auto px-4 pt-6 pb-24"
          >
            <div className="mb-6">
              <h2 className="font-heading text-2xl font-bold mb-1">What do you study?</h2>
              <p className="text-muted-foreground text-sm">Select your degree at Afeka Academic College</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {DEGREES.map((deg, i) => (
                <motion.button
                  key={deg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleDegreeSelect(deg.id)}
                  className={`
                    relative rounded-2xl overflow-hidden border-2 transition-all duration-200 text-left group
                    ${degree === deg.id
                      ? 'border-primary shadow-lg shadow-primary/20'
                      : 'border-border hover:border-primary/40 hover:shadow-md'
                    }
                  `}
                >
                  {/* Image */}
                  <div className="relative h-28 overflow-hidden">
                    <img
                      src={deg.image}
                      alt={deg.id}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 transition-opacity duration-200 ${
                      degree === deg.id
                        ? 'bg-primary/40'
                        : 'bg-black/30 group-hover:bg-black/20'
                    }`} />
                    {/* Selected check */}
                    {degree === deg.id && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-2 right-2 w-7 h-7 bg-primary rounded-full flex items-center justify-center shadow-lg"
                      >
                        <Check className="w-4 h-4 text-white" strokeWidth={3} />
                      </motion.div>
                    )}
                    {!deg.hasContent && (
                      <div className="absolute bottom-2 left-2">
                        <span className="text-[9px] bg-black/60 text-white/80 px-2 py-0.5 rounded-full font-medium">
                          Coming soon
                        </span>
                      </div>
                    )}
                    {deg.hasContent && (
                      <div className="absolute bottom-2 left-2">
                        <span className="text-[9px] bg-primary/80 text-white px-2 py-0.5 rounded-full font-semibold">
                          ✦ Full content
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Text */}
                  <div className="p-3 bg-card">
                    <p className="text-xs font-bold text-foreground leading-tight">{deg.id}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{deg.subtitle}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Coming Soon */}
        {step === 'coming-soon' && (
          <motion.div
            key="coming-soon"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-3xl mx-auto px-4 pt-12 pb-24 text-center"
          >
            <div className="relative w-48 h-32 mx-auto mb-6 rounded-2xl overflow-hidden">
              <img src={selectedDegree?.image} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="text-5xl">🚀</span>
              </div>
            </div>
            <h2 className="font-heading text-2xl font-bold mb-2">{degree}</h2>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto mb-8">
              Content for this degree will be available very soon. You can still select this degree and complete the stage.
            </p>
            <div className="flex flex-col gap-3 max-w-xs mx-auto">
              <Button
                onClick={handleComplete}
                disabled={saving}
                className="h-12 rounded-xl font-semibold gap-2 shadow-lg shadow-primary/20"
              >
                {saving
                  ? <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  : <><Check className="w-5 h-5" /> Complete Stage 1</>
                }
              </Button>
              <Button variant="outline" onClick={() => setStep('degree')} className="h-11 rounded-xl">
                Choose another degree
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Job Paths */}
        {step === 'paths' && (
          <motion.div
            key="paths"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.25 }}
            className="max-w-3xl mx-auto px-4 pt-6 pb-24"
          >
            {/* Selected degree chip */}
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0">
                <img src={selectedDegree?.image} alt="" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Your degree</p>
                <p className="text-sm font-bold">{degree}</p>
              </div>
              <button onClick={() => setStep('degree')} className="ml-auto text-xs text-primary hover:underline">Change</button>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-1">
                <Briefcase className="w-4 h-4 text-primary" />
                <h2 className="font-heading text-lg font-bold">Which roles interest you?</h2>
                {selectedPaths.length > 0 && (
                  <span className="ml-auto px-2.5 py-1 bg-primary/10 rounded-full text-xs font-bold text-primary">
                    {selectedPaths.length} selected
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">Select one or more career paths to explore</p>
            </div>

            <div className="grid gap-3">
              {availablePaths.map((path, i) => (
                <JobPathCard
                  key={path}
                  path={path}
                  isSelected={selectedPaths.includes(path)}
                  onToggle={() => togglePath(path)}
                  onExpand={() => setExpandedPath(expandedPath === path ? null : path)}
                  isExpanded={expandedPath === path}
                  index={i}
                />
              ))}
            </div>

            {selectedPaths.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6"
              >
                <Button
                  onClick={handleComplete}
                  disabled={saving}
                  className="w-full h-13 rounded-xl text-base font-semibold gap-2 shadow-lg shadow-primary/20"
                  style={{ height: '52px' }}
                >
                  {saving
                    ? <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    : <><Check className="w-5 h-5" /> Complete Stage 1</>
                  }
                </Button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}