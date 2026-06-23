import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Trophy, Phone, Wifi } from 'lucide-react';
import useUserProgress from '@/hooks/useUserProgress';
import { base44 } from '@/api/base44Client';
import MapStageNode from '@/components/map/MapStageNode';
import StageCelebrationModal from '@/components/map/StageCelebrationModal';
import CareerGuideAvatar from '@/components/CareerGuideAvatar';

const stages = [
{ num: 1, title: 'Career Discovery', subtitle: 'Find your path', path: '/career-discovery', emoji: '🧭', color: '#22c55e' },
{ num: 2, title: 'Career Mentor', subtitle: 'Get AI guidance', path: '/mentor', emoji: '🤖', color: '#16a34a' },
{ num: 3, title: 'CV Builder', subtitle: 'Craft your story', path: '/cv-builder', emoji: '📄', color: '#15803d' }];


// Single source of truth: x/y as % of map area (y=0 top, y=100 bottom)
// Both CSS absolute positioning and SVG path use these same values.
const nodePositions = [
{ x: 50, y: 82 }, // Stage 1 — bottom center
{ x: 68, y: 55 }, // Stage 2 — right middle
{ x: 32, y: 28 } // Stage 3 — left upper
];

const SEEN_KEY = 'nextstep_seen_modals';
function getSeenModals() {
  try {return JSON.parse(localStorage.getItem(SEEN_KEY) || '[]');} catch {return [];}
}
function markModalSeen(stageNum) {
  const seen = getSeenModals();
  if (!seen.includes(stageNum)) localStorage.setItem(SEEN_KEY, JSON.stringify([...seen, stageNum]));
}



export default function CareerMap() {
  const { progress, loading, isStageCompleted, isStageUnlocked, user, backendProgress } = useUserProgress();
  const navigate = useNavigate();
  const [celebration, setCelebration] = useState(null);
  const [initializedRef] = useState({ done: false, prev: null });

  const completedStages = progress?.completed_stages || [];
  const allCompleted = stages.every((s) => isStageCompleted(s.num));
  const completedCount = completedStages.length;

  useEffect(() => {
    if (loading) return;
    const key = completedStages.join(',');

    // First load: store baseline, show modal for any unseen completions
    if (!initializedRef.done) {
      initializedRef.done = true;
      initializedRef.prev = completedStages;
      // Check if there's a stage completed but modal not yet seen (e.g. returned from a stage)
      const seen = getSeenModals();
      const unseen = completedStages.filter(s => !seen.includes(s));
      if (unseen.length > 0) {
        const latest = Math.max(...unseen);
        setCelebration(allCompleted && !seen.includes('all') ? 'all' : latest);
      }
      return;
    }

    // Subsequent updates: detect newly completed stages
    const prev = initializedRef.prev || [];
    const seen = getSeenModals();
    const newlyDone = completedStages.filter(s => !prev.includes(s) && !seen.includes(s));
    initializedRef.prev = completedStages;

    if (newlyDone.length > 0) {
      const latest = Math.max(...newlyDone);
      setCelebration(allCompleted && !seen.includes('all') ? 'all' : latest);
    }
  }, [completedStages.join(','), loading]);

  const handleCloseCelebration = () => {
    if (celebration === 'all') markModalSeen('all');else
    if (celebration) markModalSeen(celebration);
    setCelebration(null);
  };

  if (loading) return null;

  return (
    <div
      className="flex flex-col relative overflow-hidden"
      style={{ height: 'calc(100vh - 64px)' }}>
      
      {/* ─── z-0: BACKGROUND ─── */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        {/* Main gradient */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(170deg, #f0fdf4 0%, #dcfce7 30%, #f8fafc 65%, #f0fdf4 100%)'
        }} />

        {/* Dot grid */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dotgrid" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1.1" fill="#22c55e" opacity="0.15" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotgrid)" />
        </svg>

        {/* Soft blobs */}
        <div className="absolute rounded-full" style={{
          width: 280, height: 280, top: '-60px', right: '-60px',
          background: 'radial-gradient(circle, rgba(34,197,94,0.12) 0%, transparent 70%)'
        }} />
        <div className="absolute rounded-full" style={{
          width: 220, height: 220, bottom: '15%', left: '-50px',
          background: 'radial-gradient(circle, rgba(34,197,94,0.10) 0%, transparent 70%)'
        }} />
        <div className="absolute rounded-full" style={{
          width: 160, height: 160, top: '40%', right: '-20px',
          background: 'radial-gradient(circle, rgba(34,197,94,0.07) 0%, transparent 70%)'
        }} />

        {/* Twinkling stars */}
        {[
        { top: '8%', left: '6%', s: 4, d: 0 },
        { top: '18%', right: '8%', s: 3, d: 0.6 },
        { top: '32%', left: '10%', s: 3, d: 1.1 },
        { top: '50%', right: '5%', s: 4, d: 0.3 },
        { top: '68%', left: '4%', s: 3, d: 0.8 },
        { top: '78%', right: '14%', s: 3, d: 1.4 },
        { top: '88%', left: '28%', s: 4, d: 0.5 }].
        map((dot, i) =>
        <motion.div
          key={i}
          className="absolute rounded-full bg-green-400"
          style={{ width: dot.s, height: dot.s, top: dot.top, left: dot.left, right: dot.right }}
          animate={{ scale: [1, 2.2, 1], opacity: [0.15, 0.6, 0.15] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: dot.d, ease: 'easeInOut' }} />

        )}
      </div>

      {/* ─── z-10: HEADER ─── */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative flex-shrink-0 pt-4 px-4 pb-3"
        style={{ zIndex: 10 }}>
        
        <div className="flex items-center justify-between max-w-sm mx-auto">
          {/* Logo + greeting */}
          <div>
            <h1 className="font-heading text-2xl font-bold tracking-tight text-gray-900">
              Next<span className="text-green-500">Step</span>
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Hey {user?.full_name?.split(' ')[0] || 'Student'} 👋
            </p>
          </div>

          {/* Center: Contacts pill */}
          <Link
            to="/contacts"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500 hover:bg-green-600 active:scale-95 transition-all shadow-md shadow-green-200 text-white">
            
            <Phone className="w-3 h-3" />
            <span className="text-[11px] font-bold tracking-wide">CONTACTS</span>
          </Link>

          {/* Progress badge */}
          <div className="flex flex-col items-end gap-0.5">
            <motion.div
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-green-200 rounded-full shadow-sm"
              animate={{ boxShadow: ['0 0 0px rgba(34,197,94,0)', '0 0 12px rgba(34,197,94,0.3)', '0 0 0px rgba(34,197,94,0)'] }}
              transition={{ duration: 2.5, repeat: Infinity }}>
              
              <Sparkles className="w-3 h-3 text-green-500" />
              <span className="text-xs font-bold text-green-600">{progress?.progress_percentage || 0}%</span>
            </motion.div>
            <span className="text-[9px] text-gray-400 font-medium">{completedCount}/3 done</span>
          </div>
        </div>

        {/* Backend progress status */}
        {backendProgress && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-[10px] font-semibold text-center px-2 py-1 rounded-full bg-green-100 text-green-700"
          >
            <div className="flex items-center justify-center gap-1">
              <Wifi className="w-3 h-3" />
              Backend progress loaded
            </div>
            <div className="mt-1 text-[9px] opacity-70">
              Degree: {backendProgress.progress?.selected_degree || 'Not selected'} | 
              Stage: {backendProgress.progress?.unlocked_stage || 'N/A'}
            </div>
            <div className="mt-0.5 text-[9px] opacity-70">
              Completed: {Object.values(backendProgress.progress?.completed_stages || {}).filter(Boolean).length}/3
            </div>
          </motion.div>
        )}

        {/* Progress bar */}
        <div className="max-w-sm mx-auto mt-3">
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden shadow-inner">
            <motion.div
              className="h-full rounded-full relative overflow-hidden"
              style={{ background: 'linear-gradient(90deg, #22c55e, #16a34a)' }}
              initial={{ width: 0 }}
              animate={{ width: `${progress?.progress_percentage || 0}%` }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}>
              
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'linear', delay: 1.5 }} />
              
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* ─── MAP AREA ─── */}
      <div className="flex-1 relative min-h-0">
        <div className="relative w-full h-full max-w-sm mx-auto">

          {/* ── z-1: SVG route line — viewBox matches CSS % coords directly ── */}
          {/* Nodes: S1(50,82), S2(68,55), S3(32,28), Trophy(50,5) — all in viewBox 0-100 */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{ zIndex: 1 }}
            fill="none">
            
            {/* Base dashed track through all 4 points */}
            <path
              d="M 50 82 C 58 72, 70 65, 68 55 C 66 44, 36 38, 32 28 C 30 18, 44 8, 50 5"
              stroke="#b0cba8"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="4 4"
              opacity="0.4" />
            

            {/* Completed green overlay segments */}
            {completedCount >= 1 &&
            <path
              d="M 50 82 C 58 72, 70 65, 68 55"
              stroke="#4ade80"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.45" />

            }
            {completedCount >= 2 &&
            <path
              d="M 68 55 C 66 44, 36 38, 32 28"
              stroke="#4ade80"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.45" />

            }
            {completedCount >= 3 &&
            <path
              d="M 32 28 C 30 18, 44 8, 50 5"
              stroke="#4ade80"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.45" />

            }
          </svg>

          {/* ── z-10: TROPHY — at SVG endpoint (50, 5) ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, type: 'spring', stiffness: 220 }}
            className="absolute"
            style={{ top: '-1%', left: '42%', transform: 'translate(-50%, -50%)', zIndex: 10 }}>
            
            <motion.div
              animate={allCompleted ?
              { rotate: [0, -10, 10, -10, 10, 0], scale: [1, 1.15, 1] } :
              { y: [0, -6, 0] }
              }
              transition={allCompleted ?
              { duration: 0.7, repeat: 3 } :
              { duration: 3, repeat: Infinity, ease: 'easeInOut' }
              }
              className="flex flex-col items-center gap-1.5">
              
              {allCompleted &&
              <motion.div
                className="absolute -inset-6 rounded-full opacity-100"
                style={{ background: 'radial-gradient(circle, rgba(251,191,36,0.35) 0%, transparent 70%)' }}
                animate={{ scale: [1, 1.25, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }} />

              }
              {/* 3D trophy button */}
              <div className={`
                relative flex items-center justify-center rounded-2xl shadow-xl
                ${allCompleted ?
              'bg-gradient-to-b from-yellow-300 to-amber-500' :
              'bg-gradient-to-b from-gray-200 to-gray-300'}
              `
              } style={{
                width: 56, height: 56,
                boxShadow: allCompleted ?
                '0 6px 0 #b45309, 0 8px 16px rgba(180,83,9,0.35)' :
                '0 5px 0 #9ca3af, 0 8px 16px rgba(0,0,0,0.12)'
              }}>
                <Trophy className={`w-7 h-7 ${allCompleted ? 'text-white' : 'text-gray-400'}`} />
              </div>
              <div className={`text-center ${allCompleted ? '' : 'opacity-40'}`}>
                <p className={`text-[10px] font-black ${allCompleted ? 'text-amber-600' : 'text-gray-400'}`}>
                  {allCompleted ? '🏆 Career Ready!' : 'Final Goal'}
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* ── z-30: STAGE NODES (always on top) ── */}
          {stages.map((stage, index) => {
            const { x, y } = nodePositions[index];
            const isCompleted = isStageCompleted(stage.num);
            const isUnlocked = isStageUnlocked(stage.num);
            const isCurrent = !isCompleted && isUnlocked;
            return (
              <div
                key={stage.num}
                className="absolute"
                style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)', zIndex: 30 }}>
                
                <MapStageNode
                  stage={stage}
                  isCompleted={isCompleted}
                  isUnlocked={isUnlocked}
                  isCurrent={isCurrent}
                  onClick={() => isUnlocked && navigate(stage.path)}
                  delay={index * 0.18 + 0.3} />
                
              </div>);

          })}
        </div>
      </div>

      {/* ── z-50: FOX AVATAR ── */}
      <CareerGuideAvatar mode={allCompleted ? 'celebrating' : completedCount > 0 ? 'active' : 'idle'} />

      {/* ── Celebration Modal ── */}
      <AnimatePresence>
        {celebration &&
        <StageCelebrationModal
          stageNum={celebration}
          stages={stages}
          onClose={handleCloseCelebration} />

        }
      </AnimatePresence>
    </div>);

}